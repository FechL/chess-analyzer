import { Chess, type Square } from "chess.js";
import { parseInfo } from "./chess";
import type { EngineLine, Evaluation } from "./chess";

export function validateEngineFen(fen: string): string | undefined {
  let chess: Chess;
  try {
    chess = new Chess(fen);
  } catch {
    return "Posisi FEN tidak valid.";
  }
  const counts = {
    w: { k: 0, q: 0, r: 0, b: 0, n: 0, p: 0, total: 0 },
    b: { k: 0, q: 0, r: 0, b: 0, n: 0, p: 0, total: 0 },
  };
  let wk: [number, number, Square] | undefined;
  let bk: [number, number, Square] | undefined;
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (!piece) continue;
      const bucket = counts[piece.color];
      bucket[piece.type]++;
      bucket.total++;
      if (piece.type === "p" && (r === 0 || r === 7)) {
        return "Pion tidak boleh berada di baris 1 atau 8.";
      }
      if (piece.type === "k") {
        if (piece.color === "w") wk = [r, f, piece.square];
        else bk = [r, f, piece.square];
      }
    }
  }
  if (counts.w.k !== 1 || counts.b.k !== 1 || !wk || !bk) {
    return "Setiap sisi harus memiliki tepat satu raja.";
  }
  if (Math.abs(wk[0] - bk[0]) <= 1 && Math.abs(wk[1] - bk[1]) <= 1) {
    return "Kedua raja tidak boleh bersebelahan.";
  }
  const turn = chess.turn();
  const opponentKing = turn === "w" ? bk[2] : wk[2];
  if (chess.isAttacked(opponentKing, turn)) {
    return "Raja lawan tidak boleh sedang skak saat bukan gilirannya.";
  }
  for (const color of ["w", "b"] as const) {
    const c = counts[color];
    const promotedExtras =
      Math.max(0, c.q - 1) +
      Math.max(0, c.r - 2) +
      Math.max(0, c.b - 2) +
      Math.max(0, c.n - 2);
    if (c.p > 8 || c.total > 16 || c.p + promotedExtras > 8) {
      return "Posisi kustom melebihi batas buah catur standar (maks. 16 buah per sisi, termasuk promosi dari pion yang hilang) sehingga tidak dapat dianalisis Stockfish.";
    }
  }
  return undefined;
}

export class LocalEngine {
  private worker: Worker;
  private queue: Promise<unknown> = Promise.resolve();
  private pending?: {
    fen: string;
    lines: Map<number, EngineLine>;
    resolve: (e: Evaluation) => void;
    reject: (e: Error) => void;
    timer: ReturnType<typeof setTimeout>;
    onInfo?: (e: Evaluation) => void;
  };
  private readyResolve!: () => void;
  private readyReject!: (e: Error) => void;
  private initTimer: ReturnType<typeof setTimeout>;
  private isReady = false;
  private dead = false;
  ready: Promise<void>;
  constructor(variant: "lite" | "full" = "lite") {
    this.ready = new Promise((resolve, reject) => {
      this.readyResolve = resolve;
      this.readyReject = reject;
    });
    // Attach a handler immediately: teardown during React StrictMode must not cause an unhandled rejection.
    this.ready.catch(() => {});
    this.worker = new Worker(
      variant === "full" ? "/engine/stockfish-full.js" : "/engine/stockfish.js",
    );
    this.worker.onmessage = (e) => this.handle(String(e.data));
    this.worker.onerror = () =>
      this.fail(
        new Error(
          this.isReady
            ? "Analisis gagal: posisi tidak didukung oleh Stockfish."
            : "Stockfish gagal dimuat. Jalankan npm run prepare:engine, lalu muat ulang halaman.",
        ),
      );
    this.initTimer = setTimeout(
      () =>
        this.fail(
          new Error(
            "Stockfish terlalu lama dimuat. Muat ulang halaman untuk mencoba kembali.",
          ),
        ),
      30000,
    );
    this.send("uci");
  }
  private send(cmd: string) {
    if (!this.dead) this.worker.postMessage(cmd);
  }
  private snapshot(): Evaluation {
    const p = this.pending!;
    const lines = [...p.lines.values()].sort((a, b) => a.multipv - b.multipv);
    return {
      fen: p.fen,
      lines,
      bestmove: lines[0]?.pv[0] ?? "",
      depth: lines[0]?.depth ?? 0,
      cp: lines[0]?.cp ?? 0,
      mate: lines[0]?.mate,
    };
  }
  private handle(text: string) {
    if (text === "uciok") {
      this.send("setoption name Hash value 64");
      this.send("isready");
    }
    if (text === "readyok") {
      clearTimeout(this.initTimer);
      this.isReady = true;
      this.readyResolve();
    }
    const p = this.pending;
    if (!p) return;
    const info = parseInfo(text, p.fen.split(" ")[1] as "w" | "b");
    if (info) {
      p.lines.set(info.multipv, info);
      p.onInfo?.(this.snapshot());
    }
    if (text.startsWith("bestmove ")) {
      clearTimeout(p.timer);
      const evaluation = this.snapshot();
      evaluation.bestmove = text.split(" ")[1];
      this.pending = undefined;
      p.resolve(evaluation);
    }
  }
  analyze(
    fen: string,
    options: {
      ms?: number;
      multiPV?: number;
      depth?: number;
      skill?: number;
      onInfo?: (e: Evaluation) => void;
    } = {},
  ): Promise<Evaluation> {
    const run = async () => {
      await this.ready;
      if (this.dead) throw new Error("Engine sudah dihentikan.");
      const invalid = validateEngineFen(fen);
      if (invalid) throw new Error(invalid);
      const chess = new Chess(fen);
      if (chess.isGameOver())
        return {
          fen,
          lines: [],
          bestmove: "",
          depth: 0,
          cp: chess.isCheckmate() ? (chess.turn() === "w" ? -10000 : 10000) : 0,
          mate: chess.isCheckmate() ? 0 : undefined,
        };
      return new Promise<Evaluation>((resolve, reject) => {
        const ms = options.ms ?? 650;
        this.pending = {
          fen,
          lines: new Map(),
          resolve,
          reject,
          onInfo: options.onInfo,
          timer: setTimeout(
            () =>
              this.fail(
                new Error(
                  "Analisis terhenti. Muat ulang untuk memulai ulang engine.",
                ),
              ),
            ms + 15000,
          ),
        };
        this.send(`setoption name MultiPV value ${options.multiPV ?? 1}`);
        this.send(`setoption name Skill Level value ${options.skill ?? 20}`);
        this.send(`position fen ${fen}`);
        this.send(
          `go movetime ${ms}${options.depth ? ` depth ${Math.max(1, Math.min(60, Math.round(options.depth)))}` : ""}`,
        );
      });
    };
    const task = this.queue.then(run);
    this.queue = task.catch(() => {});
    return task;
  }
  stop() {
    if (this.pending) this.send("stop");
  }
  private fail(error: Error) {
    clearTimeout(this.initTimer);
    this.readyReject(error);
    if (this.pending) {
      clearTimeout(this.pending.timer);
      this.pending.reject(error);
      this.pending = undefined;
    }
    this.dead = true;
    this.worker.terminate();
  }
  destroy() {
    this.fail(new Error("Engine ditutup."));
  }
}
