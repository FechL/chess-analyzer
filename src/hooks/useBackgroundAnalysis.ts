import { useEffect, useRef, useState } from "react";
import type { GameData } from "../lib/chess";
import { BackgroundAnalysisQueue } from "../lib/background-analysis";
import type { BackgroundAnalysisJobs } from "../lib/background-analysis";

export function useBackgroundAnalysis() {
  const [jobs, setJobs] = useState<BackgroundAnalysisJobs>({});
  const queue = useRef<BackgroundAnalysisQueue | undefined>(undefined);
  useEffect(() => {
    const instance = new BackgroundAnalysisQueue(setJobs);
    queue.current = instance;
    return () => { instance.destroy(); queue.current = undefined; };
  }, []);
  return {
    jobs,
    enqueue: (games: GameData[], variant: "lite" | "full") => queue.current?.enqueue(games, variant),
    cancel: (game: GameData) => queue.current?.cancel(game),
  };
}
