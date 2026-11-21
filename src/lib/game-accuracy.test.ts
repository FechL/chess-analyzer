import { afterEach, describe, expect, it, vi } from "vitest";
import { annotate, historyOf, parseGame, toPgn } from "./chess";
import type { Evaluation } from "./chess";
import {
  completedGameAccuracy,
  gameAccuracy,
  migrateGameAccuracies,
  gameAccuracyKey,
  readGameAccuracies,
  saveGameAccuracy,
} from "./game-accuracy";

const game = parseGame("1. e4 e5 2. Nf3 Nc6 *");
const evaluation = (fen: string): Evaluation => ({
  fen,
  cp: 0,
  depth: 12,
  bestmove: "",
  lines: [],
});
const reviews = historyOf(game).map((move, index) => ({
  ...annotate(evaluation(move.before), evaluation(move.after), move, index + 1),
  accuracy: [90, 80, 100, 95][index],
}));

describe("saved game accuracy", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("combines weighted and harmonic means for each player's mainline moves", () => {
    expect(completedGameAccuracy(game, reviews)).toEqual({
      white: "94.9",
      black: "87.2",
    });
    expect(completedGameAccuracy(game, [...reviews, reviews[0]])).toEqual({
      white: "94.9",
      black: "87.2",
    });
  });

  it("does not show a full-game accuracy for incomplete or mismatched reviews", () => {
    expect(completedGameAccuracy(game, reviews.slice(1))).toBeUndefined();
    expect(
      completedGameAccuracy(parseGame("1. e4 c5 2. Nf3 Nc6 *"), reviews),
    ).toBeUndefined();
  });

  it("matches reimported games despite different metadata and orientation", () => {
    expect(
      gameAccuracyKey({
        ...game,
        perspective: "b",
        source: "Chess.com",
        whiteElo: "1500",
      }),
    ).toBe(gameAccuracyKey(game));
    expect(gameAccuracyKey({ ...game, moves: ["d4", "d5"] })).not.toBe(
      gameAccuracyKey(game),
    );
  });

  it("keeps previous games' scores after another game is reviewed and reloads them", () => {
    const storage = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    });
    saveGameAccuracy(game, reviews);
    const shorter = { ...game, moves: game.moves.slice(0, 2) };
    saveGameAccuracy(shorter, reviews.slice(0, 2));
    expect(readGameAccuracies()[gameAccuracyKey(game)]).toEqual({
      white: "94.9",
      black: "87.2",
    });
    expect(readGameAccuracies()[gameAccuracyKey(shorter)]).toEqual({
      white: "90.0",
      black: "80.0",
    });
  });

  it("also reads a complete review saved before this feature was added", () => {
    vi.stubGlobal("localStorage", {
      getItem: (key: string) =>
        key === "kuda-last-review"
          ? JSON.stringify({ pgn: toPgn(game), items: reviews })
          : null,
    });
    expect(readGameAccuracies()[gameAccuracyKey(game)]).toEqual({
      white: "94.9",
      black: "87.2",
    });
  });
  it("gives a decisive error more influence than routine moves", () => {
    const cps = [0, -20, -20, -600, -600];
    const items = historyOf(game).map((move, i) => ({
      ...annotate({ ...evaluation(move.before), cp: cps[i] }, { ...evaluation(move.after), cp: cps[i + 1] }, move, i + 1),
      accuracy: [100, 100, 20, 100][i],
    }));
    const score = completedGameAccuracy(game, items)!;
    expect(Number(score.white)).toBeLessThan(40); // A simple mean would be 60.
    expect(score.black).toBe("100.0");
  });
  it("handles zero accuracy without NaN or infinity", () => {
    const items = reviews.map(item => ({ ...item, accuracy: item.ply === 1 ? 0 : 100 }));
    expect(completedGameAccuracy(game, items)).toEqual({ white: "25.0", black: "100.0" });
  });
  it("keeps sparse live reviews separate and supports a black-to-move custom start", () => {
    expect(gameAccuracy(game, [reviews[0], reviews[3]])).toEqual({ white: "90.0", black: "95.0" });
    const custom = { ...game, startFen: game.startFen.replace(" w ", " b "), moves: ["e5", "Nf3"] };
    const items = historyOf(custom).map((move, i) => annotate(evaluation(move.before), evaluation(move.after), move, i + 1));
    expect(completedGameAccuracy(custom, items)).toEqual({ white: "100.0", black: "100.0" });
  });
  it("does not expose old arithmetic scores without their original evaluations", () => {
    vi.stubGlobal("localStorage", { getItem: (key: string) => key === "kuda-game-accuracies" ? JSON.stringify({ [gameAccuracyKey(game)]: { white: "99.0", black: "98.0" } }) : null });
    expect(readGameAccuracies()).toEqual({});
  });
  it("recalculates cached evaluations and persists the migrated method without deleting the old cache", () => {
    const key = gameAccuracyKey(game);
    const storage = new Map<string, string>([
      ["kuda-game-accuracies", JSON.stringify({ [key]: { white: "99.0", black: "98.0" } })],
      ["kuda-game-reviews", JSON.stringify({ [key]: reviews })],
    ]);
    vi.stubGlobal("localStorage", { getItem: (key: string) => storage.get(key) ?? null, setItem: (key: string, value: string) => storage.set(key, value) });
    migrateGameAccuracies();
    expect(readGameAccuracies()[key]).toEqual({ white: "94.9", black: "87.2" });
    expect(JSON.parse(storage.get("kuda-game-accuracies-v2")!)[key]).toEqual({ white: "94.9", black: "87.2" });
    expect(JSON.parse(storage.get("kuda-game-accuracies")!)[key].white).toBe("99.0");
  });
});
