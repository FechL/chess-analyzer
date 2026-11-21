import { annotate, historyOf } from "./chess";
import type { Evaluation, GameData, ReviewMove } from "./chess";
import { LocalEngine } from "./engine";
import { gameAccuracyKey, saveGameAccuracy } from "./game-accuracy";
import { saveGameReview } from "./game-review-cache";

export type BackgroundAnalysisJob = {
  status: "queued" | "running" | "complete" | "error" | "cancelled";
  completed: number;
  total: number;
  reviews: ReviewMove[];
  error?: string;
};
export type BackgroundAnalysisJobs = Record<string, BackgroundAnalysisJob>;
type Analyzer = {
  analyze: (fen: string, options: { ms: number }) => Promise<Evaluation>;
  destroy: () => void;
};

// One worker processes the queue sequentially, including when Home is unmounted.
export class BackgroundAnalysisQueue {
  private jobs: BackgroundAnalysisJobs = {};
  private pending: { game: GameData; variant: "lite" | "full"; token: number }[] = [];
  private tokens = new Map<string, number>();
  private sequence = 0;
  private activeKey?: string;
  private active = false;
  private disposed = false;
  private engine?: Analyzer;

  constructor(
    private onChange: (jobs: BackgroundAnalysisJobs) => void,
    private createEngine: (variant: "lite" | "full") => Analyzer = variant => new LocalEngine(variant),
  ) {}

  enqueue(games: GameData[], variant: "lite" | "full") {
    if (this.disposed) return;
    for (const game of games.slice(0, 10)) {
      const key = gameAccuracyKey(game);
      const previous = this.jobs[key];
      if (!game.moves.length || previous?.status === "queued" || previous?.status === "running") continue;
      this.jobs[key] = { status: "queued", completed: 0, total: game.moves.length, reviews: [] };
      const token = ++this.sequence;
      this.tokens.set(key, token);
      this.pending.push({ game, variant, token });
    }
    this.emit();
    void this.run();
  }

  cancel(game: GameData) {
    const key = gameAccuracyKey(game);
    const job = this.jobs[key];
    if (!job || !["queued", "running"].includes(job.status)) return;
    this.tokens.set(key, ++this.sequence);
    this.pending = this.pending.filter(item => gameAccuracyKey(item.game) !== key);
    this.jobs[key] = { ...job, status: "cancelled" };
    if (this.activeKey === key) {
      this.engine?.destroy();
      this.engine = undefined;
    }
    this.emit();
  }

  private emit() {
    if (!this.disposed) this.onChange({ ...this.jobs });
  }

  private async run() {
    if (this.active || this.disposed) return;
    this.active = true;
    try {
      jobs: while (this.pending.length && !this.disposed) {
        const { game, variant, token } = this.pending.shift()!;
        const key = gameAccuracyKey(game);
        const cancelled = () => this.tokens.get(key) !== token;
        let job = { ...this.jobs[key], status: "running" as const };
        this.jobs[key] = job;
        this.emit();
        let instance: Analyzer | undefined;
        try {
          instance = this.createEngine(variant);
          this.engine = instance;
          this.activeKey = key;
          const history = historyOf(game);
          let before = await instance.analyze(game.startFen, { ms: 350 });
          if (this.disposed) return;
          if (cancelled()) continue jobs;
          for (let i = 0; i < history.length; i++) {
            if (this.disposed) return;
            if (cancelled()) continue jobs;
            const after = await instance.analyze(history[i].after, { ms: 350 });
            if (this.disposed) return;
            if (cancelled()) continue jobs;
            job = { ...job, completed: i + 1, reviews: [...job.reviews, annotate(before, after, history[i], i + 1)] };
            this.jobs[key] = job;
            this.emit();
            before = after;
          }
          saveGameReview(game, job.reviews);
          saveGameAccuracy(game, job.reviews);
          this.jobs[key] = { ...job, status: "complete" };
        } catch (cause) {
          if (this.disposed) return;
          if (!cancelled()) this.jobs[key] = { ...job, status: "error", error: cause instanceof Error ? cause.message : String(cause) };
        } finally {
          if (this.engine === instance) instance?.destroy();
          this.engine = undefined;
          this.activeKey = undefined;
        }
        this.emit();
      }
    } finally {
      this.active = false;
    }
  }

  destroy() {
    this.disposed = true;
    this.pending = [];
    this.engine?.destroy();
    this.engine = undefined;
  }
}
