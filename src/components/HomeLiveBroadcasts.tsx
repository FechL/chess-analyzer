import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, LoaderCircle, Radio, RotateCcw } from "lucide-react";
import type { GameData } from "../lib/chess";
import { useI18n } from "../lib/i18n";
import Title from "./Title";
import Select from "./Select";
import {
  fetchBroadcastRounds,
  fetchRoundGames,
  fetchTopBroadcasts,
} from "../lib/lichess-broadcasts";
import type {
  BroadcastGame,
  BroadcastRound,
  BroadcastTournament,
  LiveBroadcastSession,
} from "../lib/lichess-broadcasts";

export default function HomeLiveBroadcasts({
  onLoad,
}: {
  onLoad: (game: GameData, live?: LiveBroadcastSession) => void;
}) {
  const { t } = useI18n();
  const [tournaments, setTournaments] = useState<BroadcastTournament[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  const [selectedTour, setSelectedTour] = useState<BroadcastTournament>();
  const [rounds, setRounds] = useState<BroadcastRound[]>([]);
  const [selectedRoundId, setSelectedRoundId] = useState("");
  const [games, setGames] = useState<BroadcastGame[]>([]);
  const [gamesBusy, setGamesBusy] = useState(false);
  const [gamesError, setGamesError] = useState("");
  const [gamesPage, setGamesPage] = useState(1);

  const tourRequest = useRef<AbortController | undefined>(undefined);
  const roundRequest = useRef<AbortController | undefined>(undefined);

  async function loadTournaments(force = false) {
    tourRequest.current?.abort();
    const controller = new AbortController();
    tourRequest.current = controller;
    setBusy(true);
    setError("");
    try {
      const list = await fetchTopBroadcasts(controller.signal, force);
      if (!controller.signal.aborted) {
        setTournaments(list);
        setPage(1);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setError((err as Error).message || "Gagal memuat daftar turnamen live dari Lichess.");
      }
    } finally {
      if (tourRequest.current === controller) setBusy(false);
    }
  }

  async function loadRound(roundId: string) {
    roundRequest.current?.abort();
    const controller = new AbortController();
    roundRequest.current = controller;
    setGamesBusy(true);
    setGamesError("");
    try {
      const list = await fetchRoundGames(roundId, controller.signal);
      if (!controller.signal.aborted) {
        setGames(list);
        setGamesPage(1);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setGamesError((err as Error).message || "Gagal memuat permainan ronde ini dari Lichess.");
      }
    } finally {
      if (roundRequest.current === controller) setGamesBusy(false);
    }
  }

  async function openTournament(tour: BroadcastTournament) {
    setSelectedTour(tour);
    setRounds([tour.round]);
    setSelectedRoundId(tour.round.id);
    setGames([]);
    setGamesPage(1);
    setGamesError("");
    void loadRound(tour.round.id);
    try {
      const allRounds = await fetchBroadcastRounds(tour.id);
      if (allRounds.length) {
        setRounds(allRounds);
      }
    } catch {
      // Keep the default round from /api/broadcast/top if full tour fetch fails.
    }
  }

  useEffect(() => {
    void loadTournaments(false);
    return () => {
      tourRequest.current?.abort();
      roundRequest.current?.abort();
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(tournaments.length / 5));
  const currentPage = Math.min(page, totalPages);
  const visibleTournaments = tournaments.slice(
    (currentPage - 1) * 5,
    currentPage * 5,
  );

  const totalGamesPages = Math.max(1, Math.ceil(games.length / 5));
  const currentGamesPage = Math.min(gamesPage, totalGamesPages);
  const visibleGames = games.slice(
    (currentGamesPage - 1) * 5,
    currentGamesPage * 5,
  );

  const activeRound =
    rounds.find((item) => item.id === selectedRoundId) || selectedTour?.round;

  return (
    <section
      className="home-games-panel home-live-broadcasts"
      aria-label={t("Turnamen live")}
    >
      <div className="home-games-heading">
        <div className="home-live-title">
          {selectedTour ? (
            <button
              type="button"
              className="icon-button home-live-back"
              aria-label={t("Kembali ke daftar turnamen")}
              title={t("Kembali ke daftar turnamen")}
              onClick={() => {
                roundRequest.current?.abort();
                setSelectedTour(undefined);
                setGames([]);
                setGamesError("");
              }}
            >
              <ArrowLeft size={15} />
            </button>
          ) : (
            <Radio size={15} className="home-live-icon" aria-hidden="true" />
          )}
          <Title as="h2">
            {selectedTour ? selectedTour.name : t("Turnamen live")}
          </Title>
        </div>
        <div>
          <button
            className="text-button"
            aria-label={t("Muat ulang siaran")}
            title={t("Muat ulang siaran")}
            disabled={selectedTour ? gamesBusy : busy}
            onClick={() => {
              if (selectedTour && selectedRoundId) {
                void loadRound(selectedRoundId);
              } else {
                void loadTournaments(true);
              }
            }}
          >
            {t("Muat ulang")}
            <RotateCcw
              size={12}
              className={(selectedTour ? gamesBusy : busy) ? "spin" : ""}
            />
          </button>
        </div>
      </div>

      {selectedTour && (
        <div className="home-broadcast-toolbar">
          <Select
            aria-label={t("Pilih ronde")}
            value={selectedRoundId}
            disabled={gamesBusy}
            onChange={(nextRoundId) => {
              setSelectedRoundId(nextRoundId);
              void loadRound(nextRoundId);
            }}
            options={rounds.map((round) => ({
              value: round.id,
              label: round.ongoing ? `● ${round.name} (LIVE)` : round.name,
            }))}
          />
        </div>
      )}

      {!selectedTour ? (
        <>
          <div
            className={`home-game-list${busy ? " is-loading" : ""}`}
            aria-busy={busy}
          >
            {busy && !tournaments.length ? (
              <div
                className="home-games-loading"
                role="status"
                aria-live="polite"
              >
                <div className="home-games-loading-header">
                  <LoaderCircle size={15} className="spin" />
                  <span>{t("Memuat…")}</span>
                </div>
                {Array.from({ length: 5 }, (_, index) => (
                  <div
                    className="home-game-skeleton"
                    key={index}
                    aria-hidden="true"
                  >
                    <span className="home-skeleton-players">
                      <span className="home-skeleton-block home-skeleton-line" />
                      <span className="home-skeleton-block home-skeleton-line is-short" />
                    </span>
                    <span className="home-skeleton-block home-skeleton-score" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                {visibleTournaments.map((tour) => (
                  <button
                    key={tour.id}
                    type="button"
                    className="home-game-row home-broadcast-row"
                    onClick={() => void openTournament(tour)}
                  >
                    <span>
                      <strong>{tour.name}</strong>
                      <small>
                        {tour.round.name}
                        {tour.location ? ` · ${tour.location}` : ""}
                        {tour.tc ? ` · ${tour.tc}` : ""}
                      </small>
                    </span>
                    {tour.ongoing && (
                      <span className="home-live-badge">
                        <span className="home-live-dot" aria-hidden="true" />
                        LIVE
                      </span>
                    )}
                    <ArrowRight size={14} />
                  </button>
                ))}
                {!tournaments.length && !error && (
                  <p className="home-games-empty">
                    {t("Tidak ada turnamen live saat ini.")}
                  </p>
                )}
              </>
            )}
          </div>
          {error && (
            <p className="error-message" role="alert">
              {t(error)}
            </p>
          )}
          {totalPages > 1 ? (
            <nav
              className="home-library-pagination"
              aria-label={t("Halaman turnamen live")}
            >
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (number) => (
                  <button
                    key={number}
                    type="button"
                    className={`icon-button${currentPage === number ? " active" : ""}`}
                    aria-label={`${t("Halaman")} ${number}`}
                    aria-current={currentPage === number ? "page" : undefined}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                ),
              )}
            </nav>
          ) : (
            <div className="home-library-pagination" aria-hidden="true" />
          )}
        </>
      ) : (
        <>
          <div
            className={`home-game-list home-broadcast-games-list${gamesBusy ? " is-loading" : ""}`}
            aria-busy={gamesBusy}
          >
            {gamesBusy && !games.length ? (
              <div
                className="home-games-loading"
                role="status"
                aria-live="polite"
              >
                <div className="home-games-loading-header">
                  <LoaderCircle size={15} className="spin" />
                  <span>{t("Memuat…")}</span>
                </div>
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    className="home-game-skeleton"
                    key={index}
                    aria-hidden="true"
                  >
                    <span className="home-skeleton-players">
                      <span className="home-skeleton-block home-skeleton-line" />
                      <span className="home-skeleton-block home-skeleton-line is-short" />
                    </span>
                    <span className="home-skeleton-block home-skeleton-score" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                {visibleGames.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="home-game-row home-broadcast-row"
                    onClick={() =>
                      onLoad(
                        item.game,
                        activeRound?.ongoing && item.ongoing
                          ? {
                              roundId: activeRound.id,
                              gameId: item.id,
                              tournamentName: selectedTour.name,
                              roundName: activeRound.name,
                            }
                          : undefined,
                      )
                    }
                  >
                    <span>
                      <strong>
                        {item.whiteTitle ? `${item.whiteTitle} ` : ""}
                        {item.white}
                        {item.whiteElo ? ` (${item.whiteElo})` : ""}
                      </strong>
                      <small>
                        {item.blackTitle ? `${item.blackTitle} ` : ""}
                        {item.black}
                        {item.blackElo ? ` (${item.blackElo})` : ""}
                      </small>
                    </span>
                    {item.ongoing ? (
                      <span className="home-live-badge">
                        <span className="home-live-dot" aria-hidden="true" />
                        LIVE
                      </span>
                    ) : (
                      <b>{item.result}</b>
                    )}
                    <ArrowRight size={14} />
                  </button>
                ))}
                {!games.length && !gamesError && (
                  <p className="home-games-empty">
                    {t("Belum ada permainan pada ronde ini.")}
                  </p>
                )}
              </>
            )}
          </div>
          {gamesError && (
            <p className="error-message" role="alert">
              {t(gamesError)}
            </p>
          )}
          {totalGamesPages > 1 ? (
            <nav
              className="home-library-pagination"
              aria-label={t("Halaman permainan siaran")}
            >
              {Array.from(
                { length: totalGamesPages },
                (_, index) => index + 1,
              ).map((number) => (
                <button
                  key={number}
                  type="button"
                  className={`icon-button${currentGamesPage === number ? " active" : ""}`}
                  aria-label={`${t("Halaman")} ${number}`}
                  aria-current={
                    currentGamesPage === number ? "page" : undefined
                  }
                  onClick={() => setGamesPage(number)}
                >
                  {number}
                </button>
              ))}
            </nav>
          ) : (
            <div className="home-library-pagination" aria-hidden="true" />
          )}
        </>
      )}
    </section>
  );
}
