import { historyOf, parseGame, readStorage, winPercent, writeStorage } from "./chess";
import type { GameData, ReviewMove } from "./chess";
import { retainReview } from "./review";

export type GameAccuracy = { white?: string; black?: string };
export type GameAccuracyIndex = Record<string, GameAccuracy>;
const STORAGE_KEY = "kuda-game-accuracies-v2";

// Metadata, clocks, and board orientation can change when reimporting a game.
export function gameAccuracyKey(game: GameData) {
  return JSON.stringify([game.startFen, game.moves]);
}

function matchingReviews(game: GameData, reviews: ReviewMove[]) {
  return [...new Map(retainReview(reviews, historyOf(game)).map(item => [item.ply, item])).values()]
    .filter(item => Number.isFinite(item.accuracy) && Number.isFinite(item.before.cp) && Number.isFinite(item.after.cp))
    .sort((a, b) => a.ply - b.ply);
}

// Volatility-weighted mean combined with harmonic mean, based on the published
// method at https://lichess.org/page/accuracy. This is not Chess.com's CAPS2.
function aggregate(game: GameData, matching: ReviewMove[]): GameAccuracy {
  const windowSize = Math.max(2, Math.min(8, Math.floor(game.moves.length / 10)));
  const weighted: { item: ReviewMove; weight: number }[] = [];
  // Do not connect unrelated positions while a review is still incomplete.
  const segments: ReviewMove[][] = [];
  for (const item of matching) {
    const previous = segments.at(-1);
    if (previous?.at(-1)!.ply === item.ply - 1) previous.push(item);
    else segments.push([item]);
  }
  for (const segment of segments) {
    const values = [winPercent(segment[0].before.cp), ...segment.map(item => winPercent(item.after.cp))];
    const size = Math.min(windowSize, values.length);
    segment.forEach((item, i) => {
      const start = Math.max(0, i - size + 2);
      const window = values.slice(start, start + size);
      const mean = window.reduce((sum, value) => sum + value, 0) / window.length;
      const deviation = Math.sqrt(window.reduce((sum, value) => sum + (value - mean) ** 2, 0) / window.length);
      weighted.push({ item, weight: Math.max(0.5, Math.min(12, deviation)) });
    });
  }
  const score = (color: "w" | "b") => {
    const moves = weighted.filter(({ item }) => item.color === color);
    if (!moves.length) return undefined;
    const scores = moves.map(({ item }) => Math.max(0, Math.min(100, item.accuracy)));
    const weightSum = moves.reduce((sum, { weight }) => sum + weight, 0);
    const weightedMean = moves.reduce((sum, { weight }, i) => sum + scores[i] * weight, 0) / weightSum;
    const harmonicMean = scores.some(value => value === 0) ? 0 : scores.length / scores.reduce((sum, value) => sum + 1 / value, 0);
    return Math.max(0, Math.min(100, (weightedMean + harmonicMean) / 2)).toFixed(1);
  };
  return { white: score("w"), black: score("b") };
}

export function gameAccuracy(game: GameData, reviews: ReviewMove[]): GameAccuracy {
  return aggregate(game, matchingReviews(game, reviews));
}

export function completedGameAccuracy(game: GameData, reviews: ReviewMove[]): GameAccuracy | undefined {
  if (!game.moves.length) return undefined;
  const matching = matchingReviews(game, reviews);
  if (matching.length !== game.moves.length) return undefined;
  return aggregate(game, matching);
}

export function readGameAccuracies(): GameAccuracyIndex {
  const index = readStorage<GameAccuracyIndex>(STORAGE_KEY, {});
  // Old percentages alone cannot be recalibrated. Reuse full evaluation data
  // when available; omit legacy scores that require a fresh game review.
  const cached = readStorage<Record<string, ReviewMove[]>>("kuda-game-reviews", {});
  for (const [key, items] of Object.entries(cached)) {
    if (index[key]) continue;
    try {
      const [startFen, moves] = JSON.parse(key);
      const game: GameData = { startFen, moves, white: "", black: "", event: "", result: "*" };
      const accuracy = completedGameAccuracy(game, items);
      if (accuracy) index[key] = accuracy;
    } catch { /* Invalid legacy reviews must not prevent Home from loading. */ }
  }
  const last = readStorage<{ pgn: string; items: ReviewMove[] } | undefined>("kuda-last-review", undefined);
  if (last?.pgn) {
    try {
      const game = parseGame(last.pgn);
      const key = gameAccuracyKey(game);
      if (!index[key]) {
        const accuracy = completedGameAccuracy(game, last.items);
        if (accuracy) index[key] = accuracy;
      }
    } catch { /* Ignore stale PGN. */ }
  }
  return index;
}

export function migrateGameAccuracies() {
  writeStorage(STORAGE_KEY, readGameAccuracies());
}

export function saveGameAccuracy(game: GameData, reviews: ReviewMove[]) {
  const accuracy = completedGameAccuracy(game, reviews);
  if (!accuracy) return;
  const index = readGameAccuracies();
  const key = gameAccuracyKey(game);
  delete index[key];
  index[key] = accuracy;
  writeStorage(STORAGE_KEY, Object.fromEntries(Object.entries(index).slice(-500)));
}
