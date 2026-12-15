import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_POSITION } from "chess.js";
import { LocalEngine, validateEngineFen } from "./engine";

class WorkerStub {
  static instances: WorkerStub[] = [];
  onmessage: ((event: { data: string }) => void) | null = null;
  onerror: (() => void) | null = null;
  messages: string[] = [];
  terminate = vi.fn();
  constructor(public url: string) {
    WorkerStub.instances.push(this);
  }
  postMessage(message: string) {
    this.messages.push(message);
  }
  emit(data: string) {
    this.onmessage?.({ data });
  }
}
const flush = async () => {
  for (let i = 0; i < 5; i++) await Promise.resolve();
};
describe("Stockfish UCI lifecycle", () => {
  const instances: LocalEngine[] = [];
  beforeEach(() => {
    WorkerStub.instances = [];
    vi.stubGlobal("Worker", WorkerStub);
    vi.useFakeTimers();
  });
  afterEach(() => {
    instances.forEach((e) => e.destroy());
    instances.length = 0;
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
  const ready = async () => {
    const engine = new LocalEngine();
    instances.push(engine);
    const worker = WorkerStub.instances.at(-1)!;
    expect(worker.messages[0]).toBe("uci");
    worker.emit("uciok");
    expect(worker.messages).toContain("setoption name Hash value 64");
    worker.emit("readyok");
    await engine.ready;
    return { engine, worker };
  };
  it("waits for initialization, parses multiple PVs, and resolves bestmove", async () => {
    const { engine, worker } = await ready();
    const promise = engine.analyze(DEFAULT_POSITION, { ms: 400, multiPV: 2 });
    await flush();
    expect(worker.messages).toContain("setoption name MultiPV value 2");
    expect(worker.messages.at(-1)).toBe("go movetime 400");
    worker.emit("info depth 12 multipv 1 score cp 31 pv e2e4 e7e5");
    worker.emit("info depth 12 multipv 2 score cp 25 pv d2d4 d7d5");
    worker.emit("bestmove e2e4 ponder e7e5");
    const result = await promise;
    expect(result.cp).toBe(31);
    expect(result.depth).toBe(12);
    expect(result.lines).toHaveLength(2);
    expect(result.bestmove).toBe("e2e4");
  });
  it("uses the selected engine build and combines depth with the time limit", async () => {
    const engine = new LocalEngine("full");
    instances.push(engine);
    const worker = WorkerStub.instances.at(-1)!;
    expect(worker.url).toBe("/engine/stockfish-full.js");
    worker.emit("uciok");
    worker.emit("readyok");
    const pending = engine.analyze(DEFAULT_POSITION, { ms: 2000, depth: 12 });
    await flush();
    expect(worker.messages.at(-1)).toBe("go movetime 2000 depth 12");
    worker.emit("info depth 12 multipv 1 score cp 31 pv e2e4");
    worker.emit("bestmove e2e4");
    expect((await pending).depth).toBe(12);
  });
  it("serializes searches so a response cannot be assigned to a different position", async () => {
    const { engine, worker } = await ready();
    const first = engine.analyze(DEFAULT_POSITION, { ms: 200 });
    const second = engine.analyze(DEFAULT_POSITION, { ms: 500 });
    await flush();
    expect(worker.messages.filter((m) => m.startsWith("go "))).toEqual([
      "go movetime 200",
    ]);
    worker.emit("info depth 8 score cp 20 pv e2e4");
    worker.emit("bestmove e2e4");
    await first;
    await flush();
    expect(worker.messages.filter((m) => m.startsWith("go "))).toEqual([
      "go movetime 200",
      "go movetime 500",
    ]);
    worker.emit("info depth 13 score cp 35 pv d2d4");
    worker.emit("bestmove d2d4");
    expect((await second).bestmove).toBe("d2d4");
  });
  it("stops a pending search and terminates workers on teardown", async () => {
    const { engine, worker } = await ready();
    const pending = engine.analyze(DEFAULT_POSITION);
    await flush();
    engine.stop();
    expect(worker.messages.at(-1)).toBe("stop");
    engine.destroy();
    await expect(pending).rejects.toThrow("Engine ditutup");
    expect(worker.terminate).toHaveBeenCalled();
  });
  it("reports a loading timeout rather than remaining stuck forever", async () => {
    const engine = new LocalEngine();
    instances.push(engine);
    const failure = expect(engine.ready).rejects.toThrow("terlalu lama");
    await vi.advanceTimersByTimeAsync(30000);
    await failure;
    expect(WorkerStub.instances[0].terminate).toHaveBeenCalled();
  });
  it("handles terminal positions without asking the engine to search", async () => {
    const { engine, worker } = await ready();
    const result = await engine.analyze("6k1/8/8/8/8/8/5PPP/4r1K1 w - - 0 1");
    expect(result.cp).toBe(-10000);
    expect(result.bestmove).toBe("");
    expect(worker.messages.some((m) => m.startsWith("go "))).toBe(false);
  });
  it("validates custom FEN piece limits and rejects without killing the worker", async () => {
    expect(validateEngineFen(DEFAULT_POSITION)).toBeUndefined();
    // 2 white queens + 7 pawns (16 pieces total, 1 promoted pawn) is valid
    expect(
      validateEngineFen("rnbqkbnr/pppppppp/8/8/3Q4/8/PPPPPPP1/RNBQKBNR w KQkq - 0 1"),
    ).toBeUndefined();
    // 17 white pieces (extra queen with all 8 pawns) is rejected
    expect(
      validateEngineFen("rnbqkbnr/pppppppp/8/8/3Q4/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"),
    ).toContain("batas buah catur standar");
    // 16 pieces but 3 knights + 8 pawns (impossible promotion) is rejected
    expect(
      validateEngineFen("rnbqkbnr/pppppppp/8/8/3N4/8/PPPPPPPP/RNB1KBNR w KQkq - 0 1"),
    ).toContain("batas buah catur standar");
    // Non-mover in check is rejected
    expect(
      validateEngineFen("4k3/8/8/8/8/8/4Q3/4K3 w - - 0 1"),
    ).toContain("skak");

    const { engine, worker } = await ready();
    await expect(
      engine.analyze("rnbqkbnr/pppppppp/8/8/3Q4/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"),
    ).rejects.toThrow("batas buah catur standar");
    // Worker must NOT be terminated and must still analyze subsequent valid positions
    expect(worker.terminate).not.toHaveBeenCalled();
    expect(worker.messages.some((m) => m.startsWith("position fen"))).toBe(false);

    const next = engine.analyze(DEFAULT_POSITION, { ms: 200 });
    await flush();
    expect(worker.messages.at(-1)).toBe("go movetime 200");
    worker.emit("info depth 10 score cp 20 pv e2e4");
    worker.emit("bestmove e2e4");
    expect((await next).bestmove).toBe("e2e4");
  });
  it("reports a runtime error instead of a load error if the worker crashes after readyok", async () => {
    const { engine, worker } = await ready();
    const pending = engine.analyze(DEFAULT_POSITION, { ms: 200 });
    await flush();
    worker.onerror?.();
    await expect(pending).rejects.toThrow("posisi tidak didukung oleh Stockfish");
  });
});
