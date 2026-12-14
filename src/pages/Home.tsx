import { Plus } from "lucide-react";
import { useI18n } from "../lib/i18n";
import Title from "../components/Title";
import HomeGames from "../components/HomeGames";
import type { SavedGame } from "../App";
import type { GameData } from "../lib/chess";
import type { BackgroundAnalysisJobs } from "../lib/background-analysis";
import type { LiveBroadcastSession } from "../lib/lichess-broadcasts";

export default function HomePage({
  saved,
  onLoad,
  onNewGame,
  backgroundJobs,
  onAnalyzeBackground,
  onCancelAnalysis,
}: {
  saved: SavedGame[];
  onLoad: (game: GameData, live?: LiveBroadcastSession) => void;
  onNewGame: () => void;
  backgroundJobs: BackgroundAnalysisJobs;
  onAnalyzeBackground: (games: GameData[]) => void;
  onCancelAnalysis: (game: GameData) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="page home-page">
      <section className="home-welcome">
        <div>
          <span className="home-eyebrow">KUDA CHESS STUDIO</span>
          <Title as="h1">{t("Satu langkah lebih baik.")}</Title>
          <p>{t("Ruang untuk bermain, memahami, dan berkembang.")}</p>
          <div className="home-analysis-actions">
            <button className="button primary" onClick={onNewGame}><Plus size={16} /><Title>{t("New Game")}</Title></button>
          </div>
        </div>
        <img
          className="home-knight"
          src="/pieces/wN.svg"
          alt=""
          draggable={false}
        />
      </section>
      <HomeGames saved={saved} onLoad={onLoad} backgroundJobs={backgroundJobs} onAnalyzeBackground={onAnalyzeBackground} onCancelAnalysis={onCancelAnalysis} />
    </div>
  );
}
