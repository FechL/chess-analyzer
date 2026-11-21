import { annotate, historyOf, winPercent } from "./chess";
import type { Evaluation, GameData, ReviewMove } from "./chess";

export type GameAnalyzer = { analyze: (fen: string, options: { ms: number }) => Promise<Evaluation> };

// Recheck suspicious improvements, losses on a supposedly best move, and
// large swings from shallow searches. Keep the same Stockfish variant.
function needsRecheck(before: Evaluation, after: Evaluation, move: ReturnType<typeof historyOf>[number]) {
  const sign = move.color === "w" ? 1 : -1;
  const loss = (winPercent(before.cp) - winPercent(after.cp)) * sign;
  const best = before.bestmove === move.from + move.to + (move.promotion || "");
  return loss < -2 || (best && loss > 2) || (Math.abs(loss) >= 8 && Math.min(before.depth, after.depth) < 16);
}

export async function analyzeGame(
  game: GameData,
  engine: GameAnalyzer,
  options: { shouldStop?: () => boolean; onProgress?: (items: ReviewMove[], completed: number, total: number) => void } = {},
): Promise<ReviewMove[] | undefined> {
  const history = historyOf(game);
  if (!history.length) return [];
  if (options.shouldStop?.()) return;
  let before = await engine.analyze(game.startFen, { ms: 350 });
  if (options.shouldStop?.()) return;
  const items: ReviewMove[] = [];
  for (let i = 0; i < history.length; i++) {
    if (options.shouldStop?.()) return;
    let after = await engine.analyze(history[i].after, { ms: 350 });
    if (options.shouldStop?.()) return;
    if (needsRecheck(before, after, history[i])) {
      before = await engine.analyze(history[i].before, { ms: 1000 });
      if (options.shouldStop?.()) return;
      after = await engine.analyze(history[i].after, { ms: 1000 });
      if (options.shouldStop?.()) return;
      // The corrected before-position is also the preceding move's after-position.
      if (i > 0) items[i - 1] = annotate(items[i - 1].before, before, history[i - 1], i);
    }
    items.push(annotate(before, after, history[i], i + 1));
    options.onProgress?.([...items], i + 1, history.length);
    before = after;
  }
  return items;
}
