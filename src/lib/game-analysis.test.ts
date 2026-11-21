import { describe, expect, it, vi } from "vitest";
import { analyzeGame } from "./game-analysis";
import { parseGame } from "./chess";
import type { Evaluation } from "./chess";

const evalAt = (fen: string, cp = 0, depth = 12, bestmove = ""): Evaluation => ({ fen, cp, depth, bestmove, lines: [] });

describe("full game evaluation quality", () => {
  it("keeps stable positions on the normal budget", async () => {
    const engine = { analyze: vi.fn(async (fen: string) => evalAt(fen)) };
    const result = await analyzeGame(parseGame("1. e4 e5 *"), engine);
    expect(result).toHaveLength(2);
    expect(engine.analyze).toHaveBeenCalledTimes(3);
  });
  it("rechecks implausible improvements instead of silently awarding 100%", async () => {
    const cps = [0, 500, 200, -100];
    const engine = { analyze: vi.fn(async (fen: string, _options: { ms: number }) => evalAt(fen, cps.shift())) };
    const result = await analyzeGame(parseGame("1. e4 *"), engine);
    expect(engine.analyze.mock.calls.map(call => call[1])).toEqual([{ ms: 350 }, { ms: 350 }, { ms: 1000 }, { ms: 1000 }]);
    expect(result![0].accuracy).toBeLessThan(40);
    expect(result![0].before.cp).toBe(200);
    expect(result![0].after.cp).toBe(-100);
  });
  it("rechecks apparent losses on the engine's own best move", async () => {
    const cps = [150, 0, 100, 100];
    const engine = { analyze: vi.fn(async (fen: string) => evalAt(fen, cps.shift(), 18, "e2e4")) };
    const result = await analyzeGame(parseGame("1. e4 *"), engine);
    expect(engine.analyze).toHaveBeenCalledTimes(4);
    expect(result![0].accuracy).toBe(100);
  });
  it("keeps neighboring evaluations consistent after a shallow tactical swing is rechecked", async () => {
    const cps = [0, 0, 400, 100, 300];
    const engine = { analyze: vi.fn(async (fen: string) => evalAt(fen, cps.shift(), 10)) };
    const result = await analyzeGame(parseGame("1. e4 e5 *"), engine);
    expect(engine.analyze).toHaveBeenCalledTimes(5);
    expect(result![0].after).toEqual(result![1].before);
    expect(result![1].before.cp).toBe(100);
    expect(result![1].after.cp).toBe(300);
  });
  it("honors cancellation during an additional quality check", async () => {
    let stopped = false;
    let calls = 0;
    const onProgress = vi.fn();
    const engine = { analyze: vi.fn(async (fen: string) => {
      if (++calls === 3) stopped = true;
      return evalAt(fen, calls === 2 ? 500 : 0);
    }) };
    expect(await analyzeGame(parseGame("1. e4 *"), engine, { shouldStop: () => stopped, onProgress })).toBeUndefined();
    expect(engine.analyze).toHaveBeenCalledTimes(3);
    expect(onProgress).not.toHaveBeenCalled();
  });
});
