import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BackgroundAnalysisQueue } from "./background-analysis";
import type { BackgroundAnalysisJobs } from "./background-analysis";
import { historyOf, parseGame } from "./chess";
import type { Evaluation } from "./chess";
import { gameAccuracyKey, readGameAccuracies } from "./game-accuracy";
import { readGameReview } from "./game-review-cache";

const game = parseGame("1. e4 e5 2. Nf3 Nc6 *");
const evaluation = (fen: string): Evaluation => ({ fen, cp: 0, depth: 12, bestmove: "", lines: [] });

describe("background game analysis", () => {
  beforeEach(() => {
    const storage = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("reports each analyzed move and saves a reusable full review and accuracy", async () => {
    const snapshots: BackgroundAnalysisJobs[] = [];
    const analyze = vi.fn(async (fen: string) => evaluation(fen));
    const destroy = vi.fn();
    const queue = new BackgroundAnalysisQueue(jobs => snapshots.push(jobs), () => ({ analyze, destroy }));
    queue.enqueue([game], "lite");
    const key = gameAccuracyKey(game);
    await vi.waitFor(() => expect(snapshots.at(-1)?.[key].status).toBe("complete"));
    expect(snapshots.map(jobs => jobs[key].completed)).toEqual(expect.arrayContaining([0, 1, 2, 3, 4]));
    expect(analyze.mock.calls.map(([fen]) => fen)).toEqual([game.startFen, ...historyOf(game).map(move => move.after)]);
    expect(readGameReview({ ...game, white: "Renamed", perspective: "b" })).toHaveLength(4);
    expect(readGameAccuracies()[key]).toEqual({ white: "100.0", black: "100.0" });
    expect(destroy).toHaveBeenCalledOnce();
    queue.destroy();
  });

  it("limits each batch to ten games, deduplicates active jobs, and runs one engine at a time", async () => {
    const games = Array.from({ length: 12 }, (_, i) => ({ ...game, startFen: game.startFen.replace(/\d+$/, String(i + 1)) }));
    let jobs: BackgroundAnalysisJobs = {};
    let live = 0;
    const create = vi.fn(() => {
      expect(++live).toBe(1);
      return { analyze: async (fen: string) => evaluation(fen), destroy: () => { live--; } };
    });
    const queue = new BackgroundAnalysisQueue(next => { jobs = next; }, create);
    queue.enqueue(games, "lite");
    queue.enqueue(games.slice(0, 2), "full");
    await vi.waitFor(() => expect(Object.values(jobs).filter(job => job.status === "complete")).toHaveLength(10));
    expect(Object.keys(jobs)).toHaveLength(10);
    expect(create).toHaveBeenCalledTimes(10);
    expect(live).toBe(0);
    queue.destroy();
  });

  it("continues the batch after a failed game without saving false results", async () => {
    const other = parseGame("1. d4 d5 *");
    let jobs: BackgroundAnalysisJobs = {};
    let count = 0;
    const queue = new BackgroundAnalysisQueue(next => { jobs = next; }, () => {
      const fail = count++ === 0;
      return { analyze: async (fen: string) => { if (fail) throw new Error("Engine failed"); return evaluation(fen); }, destroy: () => {} };
    });
    queue.enqueue([game, other], "lite");
    await vi.waitFor(() => expect(jobs[gameAccuracyKey(other)]?.status).toBe("complete"));
    expect(jobs[gameAccuracyKey(game)].status).toBe("error");
    expect(readGameReview(game)).toEqual([]);
    expect(readGameAccuracies()[gameAccuracyKey(game)]).toBeUndefined();
    queue.destroy();
  });

  it("stops and discards pending work when the account/app unmounts", async () => {
    let resolve!: (value: Evaluation) => void;
    let jobs: BackgroundAnalysisJobs = {};
    const destroy = vi.fn();
    const create = vi.fn(() => ({ analyze: () => new Promise<Evaluation>(done => { resolve = done; }), destroy }));
    const queue = new BackgroundAnalysisQueue(next => { jobs = next; }, create);
    queue.enqueue([game, parseGame("1. d4 d5 *")], "lite");
    queue.destroy();
    resolve(evaluation(game.startFen));
    await Promise.resolve();
    expect(create).toHaveBeenCalledOnce();
    expect(destroy).toHaveBeenCalled();
    expect(jobs[gameAccuracyKey(game)].completed).toBe(0);
    expect(readGameReview(game)).toEqual([]);
  });

  it("cancels a running game, continues the batch, and permits analyzing the cancelled game again", async () => {
    let jobs: BackgroundAnalysisJobs = {};
    let reject!: (reason: Error) => void;
    let count = 0;
    const interruptedDestroy = vi.fn(() => reject(new Error("Cancelled")));
    const other = parseGame("1. d4 d5 *");
    const create = vi.fn(() => {
      if (count++ === 0) return {
        analyze: () => new Promise<Evaluation>((_, fail) => { reject = fail; }),
        destroy: interruptedDestroy,
      };
      return { analyze: async (fen: string) => evaluation(fen), destroy: () => {} };
    });
    const queue = new BackgroundAnalysisQueue(next => { jobs = next; }, create);
    queue.enqueue([game, other], "lite");
    queue.cancel(game);
    expect(jobs[gameAccuracyKey(game)].status).toBe("cancelled");
    queue.enqueue([game], "lite");
    await vi.waitFor(() => expect(jobs[gameAccuracyKey(game)].status).toBe("complete"));
    expect(jobs[gameAccuracyKey(other)].status).toBe("complete");
    expect(interruptedDestroy).toHaveBeenCalledOnce();
    expect(create).toHaveBeenCalledTimes(3);
    expect(readGameReview(game)).toHaveLength(4);
    queue.destroy();
  });

  it("removes a queued game without interrupting the current game", async () => {
    let jobs: BackgroundAnalysisJobs = {};
    let resolve!: (value: Evaluation) => void;
    let first = true;
    const destroy = vi.fn();
    const other = parseGame("1. d4 d5 *");
    const create = vi.fn(() => ({
      analyze: (fen: string) => {
        if (!first) return Promise.resolve(evaluation(fen));
        first = false;
        return new Promise<Evaluation>(done => { resolve = done; });
      },
      destroy,
    }));
    const queue = new BackgroundAnalysisQueue(next => { jobs = next; }, create);
    queue.enqueue([game, other], "lite");
    queue.cancel(other);
    expect(jobs[gameAccuracyKey(other)].status).toBe("cancelled");
    expect(destroy).not.toHaveBeenCalled();
    resolve(evaluation(game.startFen));
    await vi.waitFor(() => expect(jobs[gameAccuracyKey(game)].status).toBe("complete"));
    expect(create).toHaveBeenCalledOnce();
    expect(readGameReview(other)).toEqual([]);
    queue.destroy();
  });
});
