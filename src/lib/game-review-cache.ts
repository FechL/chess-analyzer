import { historyOf, readStorage, writeStorage } from "./chess";
import type { GameData, ReviewMove } from "./chess";
import { gameAccuracyKey } from "./game-accuracy";
import { retainReview } from "./review";

const KEY = "kuda-game-reviews";

export function readGameReview(game: GameData): ReviewMove[] {
  const index = readStorage<Record<string, ReviewMove[]>>(KEY, {});
  return retainReview(index[gameAccuracyKey(game)] || [], historyOf(game));
}

export function saveGameReview(game: GameData, reviews: ReviewMove[]) {
  const matching = retainReview(reviews, historyOf(game));
  if (!matching.length) return;
  const index = readStorage<Record<string, ReviewMove[]>>(KEY, {});
  const key = gameAccuracyKey(game);
  delete index[key];
  index[key] = matching;
  writeStorage(KEY, Object.fromEntries(Object.entries(index).slice(-20)));
}
