import { useMobileLayout } from "../hooks/useMobileLayout";
import { useDesktopBoardSize } from "../hooks/useDesktopBoardSize";
import Title from "../components/Title";
import { gameAccuracy, saveGameAccuracy } from "../lib/game-accuracy";
import { readGameReview, saveGameReview } from "../lib/game-review-cache";
import EngineOptions from "../components/EngineOptions";
import CopyGameActions from "../components/CopyGameActions";
// i18n: rendered text
import { pieceAsset } from "../lib/preferences";
import { useI18n } from "@/lib/i18n";
import { useEffect, useMemo, useRef, useState } from "react";
import { Chess } from "chess.js";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowLeft,
  Bookmark,
  BookOpen,
  ChevronDown,
  Flag,
  Lightbulb,
  LoaderCircle,
  Maximize2,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  TrendingUp,
  Undo2,
  Trash2,
  WandSparkles,
} from "lucide-react";
import { NotationLine, NotationMove, NotationText } from "../components/Notation";
import Board, { EvalBar } from "../components/Board";
import {
  IconButton,
  MoveList,
  NavigationControls,
  NavigationShortcutHint,
} from "../components/Common";
import { useEngine } from "../hooks/useEngine";
import { LocalEngine, validateEngineFen } from "../lib/engine";
import { analyzeGame } from "../lib/game-analysis";
import {
  annotate,
  downloadFile,
  formatEval,
  gameStatus,
  historyOf,
  LABELS,
  material,
  pvToSan,
  readStorage,
  toPgn,
  writeStorage,
} from "../lib/chess";
import type { Evaluation, GameData, ReviewMove } from "../lib/chess";
import { formatAnalysisClock, moveDurations } from "../lib/move-time";
import { capturedBy } from "../lib/bot-game";
import { mainlineReturnPly } from "../lib/variation-navigation";
import { findBookMove } from "../lib/opening-book";
import {
  ANALYSIS_SHORTCUTS,
  getAnalysisShortcut,
} from "../lib/analysis-shortcuts";
import {
  mergePositionReview,
  retainReview,
  reviewSegments,
  isMainLinePosition,
} from "../lib/review";
import type { Settings } from "../App";

function updatePositionFen(
  fen: string,
  square: string,
  piece?: string,
  from?: string,
) {
  const fields = fen.split(" ");
  const rows = fields[0].split("/").map((row) => {
    const cells: string[] = [];
    for (const token of row)
      /\d/.test(token)
        ? cells.push(...Array(Number(token)).fill(""))
        : cells.push(token);
    return cells;
  });
  const at = (sq: string) => [8 - Number(sq[1]), sq.charCodeAt(0) - 97];
  const [r, c] = at(square);
  const current = rows[r][c];
  if (current.toLowerCase() === "k") return undefined;
  if (from) {
    const [fr, fc] = at(from);
    const moving = rows[fr][fc];
    if (!moving || (current.toLowerCase() === "k" && current !== moving))
      return undefined;
    if (moving.toLowerCase() === "p" && (r === 0 || r === 7)) return undefined;
    rows[fr][fc] = "";
    rows[r][c] = moving;
  } else if (piece === "delete") rows[r][c] = "";
  else if (piece) {
    if (piece.toLowerCase() === "p" && (r === 0 || r === 7)) return undefined;
    rows[r][c] = piece;
  }
  const placement = rows
    .map((cells) => {
      let result = "",
        empty = 0;
      for (const cell of cells) {
        if (!cell) empty++;
        else {
          if (empty) result += empty;
          result += cell;
          empty = 0;
        }
      }
      if (empty) result += empty;
      return result;
    })
    .join("/");
  return [placement, ...fields.slice(1)].join(" ");
}

export default function Analysis({
  game: mainGame,
  setGame: setMainGame,
  settings,
  onSettingsChange,
  onSave,
  isSaved = false,
  onImport,
  onPositionChange,
  onNewGame,
  onBackHome,
  customEditing,
  onCustomEditingChange,
  autoReviewOnLoad,
  onAutoReviewStarted,
  backgroundReview,
  liveBroadcast,
}: {
  game: GameData;
  setGame: (game: GameData) => void;
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
  onSave: () => void;
  isSaved?: boolean;
  onImport: () => void;
  onPositionChange: (fen: string) => void;
  onNewGame: () => void;
  onBackHome: () => void;
  autoReviewOnLoad: boolean;
  onAutoReviewStarted: () => void;
  customEditing: boolean;
  onCustomEditingChange: (editing: boolean) => void;
  backgroundReview?: ReviewMove[];
  liveBroadcast?: { roundId: string; gameId: string; tournamentName: string; roundName: string };
}) {
  const { t } = useI18n();
  const mobileLayout = useMobileLayout();
  const pageRef = useDesktopBoardSize();

  const [activeVariationId, setActiveVariationId] = useState<string>();
  const activeVariation = mainGame.variations?.find(
    (item) => item.id === activeVariationId,
  );
  const game = useMemo(
    () =>
      activeVariation
        ? {
            ...mainGame,
            moves: activeVariation.moves,
            moveTimes: mainGame.moveTimes?.slice(0, activeVariation.forkPly),
            moveDurations: mainGame.moveDurations?.slice(
              0,
              activeVariation.forkPly,
            ),
            result: "*",
          }
        : mainGame,
    [mainGame, activeVariation],
  );
  const setGame = (next: GameData) => setMainGame(customEditing ? {
    ...next,
    moves: [],
    variations: [],
    moveTimes: undefined,
    moveDurations: undefined,
    result: "*",
  } : next);
  const [ply, setPly] = useState(game.moves.length);
  const prevMainMovesRef = useRef(mainGame.moves.length);
  useEffect(() => {
    const prevLen = prevMainMovesRef.current;
    prevMainMovesRef.current = mainGame.moves.length;
    if (liveBroadcast && !activeVariation && mainGame.moves.length > prevLen) {
      setPly((current) =>
        current >= prevLen ? mainGame.moves.length : current,
      );
    }
  }, [mainGame.moves.length, liveBroadcast, activeVariation]);
  useEffect(() => {
    if (
      activeVariation &&
      isMainLinePosition(mainGame.moves, activeVariation.moves, ply)
    )
      setActiveVariationId(undefined);
  }, [activeVariation, mainGame.moves, ply]);
  const [flipped, setFlipped] = useState(mainGame.perspective === "b");
  const [tab, setTab] = useState("review");
  const [editorPiece, setEditorPiece] = useState<string>();
  const [editorSquare, setEditorSquare] = useState<string>();
  const [evaluation, setEvaluation] = useState<Evaluation>();
  const [review, setReview] = useState<ReviewMove[]>(() => {
    const stored = readGameReview(mainGame);
    if (stored.length) return stored;
    const cached = readStorage<{ pgn: string; items: ReviewMove[] }>(
      "kuda-last-review",
      { pgn: "", items: [] },
    );
    return cached.pgn === toPgn(mainGame) ? cached.items : [];
  });
  const [reviewing, setReviewing] = useState(false);
  useEffect(() => {
    if (backgroundReview?.length) setReview(items => backgroundReview.reduce(mergePositionReview, items));
  }, [backgroundReview]);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [keyboardToast, setKeyboardToast] = useState<{
    key: string;
    label: string;
    enabled: boolean;
  }>();
  useEffect(() => {
    if (!keyboardToast) return;
    const timer = setTimeout(() => setKeyboardToast(undefined), 2200);
    return () => clearTimeout(timer);
  }, [keyboardToast]);
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    readStorage("kuda-notes", {}),
  );
  const { engine, status, error: engineError } = useEngine(settings.engine);
  const reviewEngine = useRef<LocalEngine | null>(null);
  const reviewId = useRef(0);
  const autoReviewStarted = useRef(false);
  const evaluationCache = useRef(new Map<string, Evaluation>());
  const mainHistory = useMemo(
    () => historyOf(mainGame),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mainGame.startFen, mainGame.moves],
  );
  const mainBookMoves = useMemo(
    () =>
      mainHistory.map((move) =>
        findBookMove(move.before, move.from + move.to + (move.promotion ?? "")),
      ),
    [mainHistory],
  );
  const { history, bookMoves } = useMemo(() => {
    if (!activeVariation) {
      return { history: mainHistory, bookMoves: mainBookMoves };
    }
    let commonLen = 0;
    while (
      commonLen < mainHistory.length &&
      commonLen < game.moves.length &&
      mainGame.moves[commonLen] === game.moves[commonLen]
    ) {
      commonLen++;
    }
    const prefixHistory = mainHistory.slice(0, commonLen);
    const prefixBook = mainBookMoves.slice(0, commonLen);
    const chess = new Chess(
      commonLen === 0 ? game.startFen : mainHistory[commonLen - 1].after,
    );
    const suffixHistory = game.moves
      .slice(commonLen)
      .map((san) => chess.move(san));
    const suffixBook = suffixHistory.map((move) =>
      findBookMove(move.before, move.from + move.to + (move.promotion ?? "")),
    );
    return {
      history: [...prefixHistory, ...suffixHistory],
      bookMoves: [...prefixBook, ...suffixBook],
    };
  }, [activeVariation, game.moves, game.startFen, mainGame.moves, mainHistory, mainBookMoves]);
  const fen = ply === 0 ? game.startFen : (history[ply - 1]?.after ?? game.startFen);
  const position = useMemo(() => new Chess(fen), [fen]);
  useEffect(() => {
    onPositionChange(fen);
  }, [fen, onPositionChange]);
  useEffect(() => {
    if (customEditing) setTab("editor");
    else if (tab === "editor") setTab("review");
  }, [customEditing]);
  useEffect(() => {
    if (review.length) {
      writeStorage("kuda-last-review", { pgn: toPgn(mainGame), items: review });
      saveGameAccuracy(mainGame, review);
      if (retainReview(review, mainHistory).length === mainGame.moves.length)
        saveGameReview(mainGame, review);
    }
    // Only re-persist when the main line or review items change, not on variation edits.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mainGame.startFen, mainGame.moves, mainHistory, review]);
  const displayReview = useMemo(
    () =>
      retainReview(review, history).map((item) =>
        bookMoves[item.ply - 1]
          ? { ...item, annotation: "book" as const }
          : item,
      ),
    [review, bookMoves, history],
  );
  const currentMove = history[ply - 1];
  const currentBook = bookMoves[ply - 1];
  const currentReview = displayReview.find((r) => r.ply === ply);
  const result = evaluation?.fen === fen ? evaluation : undefined;
  const customFenWarning = useMemo(
    () => (customEditing ? validateEngineFen(game.startFen) : undefined),
    [customEditing, game.startFen],
  );

  useEffect(() => {
    if (
      customEditing ||
      !settings.liveEngine ||
      status !== "ready" ||
      !engine.current ||
      reviewing
    )
      return;
    let active = true;
    const instance = engine.current;
    const remember = (value: Evaluation) => {
      evaluationCache.current.set(value.fen, value);
      if (evaluationCache.current.size > 512)
        evaluationCache.current.delete(
          evaluationCache.current.keys().next().value!,
        );
    };
    const timer = setTimeout(async () => {
      setError("");
      try {
        let before = currentMove
          ? evaluationCache.current.get(currentMove.before)
          : undefined;
        if (currentMove && !before) {
          before = await instance.analyze(currentMove.before, {
            ms: 250,
            multiPV: 1,
          });
          if (!active) return;
          remember(before);
        }
        const after = await instance.analyze(fen, {
          ms: settings.analysisMs,
          multiPV: settings.multiPV,
          depth: settings.engineDepth,
          onInfo: (value) => {
            if (active && (value.depth >= 8 || value.mate !== undefined))
              setEvaluation(value);
          },
        });
        if (!active) return;
        remember(after);
        setEvaluation(after);
        if (currentMove && before) {
          const item = annotate(before, after, currentMove, ply);
          setReview((items) => mergePositionReview(items, item));
        }
      } catch (e) {
        if (active) setError((e as Error).message);
      }
    }, 80);
    return () => {
      active = false;
      clearTimeout(timer);
      instance.stop();
    };
  }, [
    fen,
    customEditing,
    currentMove,
    ply,
    history,
    status,
    settings.analysisMs,
    settings.multiPV,
    settings.engineDepth,
    settings.liveEngine,
    settings.engine,
    engine,
    reviewing,
  ]);
  useEffect(
    () => () => {
      reviewId.current++;
      reviewEngine.current?.destroy();
    },
    [],
  );
  useEffect(() => {
    writeStorage("kuda-notes", notes);
  }, [notes]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        !settings.enableShortcuts ||
        e.defaultPrevented ||
        e.isComposing ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        document.querySelector(
          'dialog[open], [role="dialog"][aria-modal="true"]',
        ) ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.closest(
              'textarea, select, [contenteditable], input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"])',
            )))
      )
        return;
      const shortcut = getAnalysisShortcut(e);
      if (shortcut) {
        e.stopPropagation();
        if ("setting" in shortcut) {
          if (customEditing) return;
          e.preventDefault();
          const enabled = !settings[shortcut.setting];
          onSettingsChange({ ...settings, [shortcut.setting]: enabled });
          setKeyboardToast({
            key: shortcut.display,
            label: shortcut.label,
            enabled,
          });
        } else {
          if (shortcut.action === "save" && customEditing) return;
          if (shortcut.action === "return" && !activeVariation) return;
          e.preventDefault();
          if (shortcut.action === "new") onNewGame();
          else if (shortcut.action === "import") onImport();
          else if (shortcut.action === "save") onSave();
          else if (shortcut.action === "start") setPly(0);
          else if (shortcut.action === "end") setPly(game.moves.length);
          else if (shortcut.action === "return") {
            stopReview();
            setActiveVariationId(undefined);
            setPly(mainlineReturnPly(mainGame, activeVariation));
          }
        }
        return;
      }
      if (e.shiftKey) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setPly((p) => Math.min(game.moves.length, p + 1));
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPly((p) => Math.max(0, p - 1));
      }
      if (e.key.toLowerCase() === "f" && !e.repeat) setFlipped((f) => !f);
    };
    window.addEventListener("keydown", handler, true);
    return () => window.removeEventListener("keydown", handler, true);
  }, [
    game.moves.length,
    settings,
    onSettingsChange,
    onNewGame,
    onImport,
    onSave,
    customEditing,
    activeVariation,
    mainGame,
  ]);
  const stopReview = () => {
    reviewId.current++;
    reviewEngine.current?.destroy();
    reviewEngine.current = null;
    setReviewing(false);
  };
  function playMove(from: string, to: string, promotion = "q") {
    try {
      const c = new Chess(fen);
      const m = c.move({ from, to, promotion });
      if (game.moves[ply] === m.san) {
        setPly(ply + 1);
        return true;
      }
      stopReview();
      const moves = [...game.moves.slice(0, ply), m.san];
      if (activeVariation && ply === game.moves.length) {
        setMainGame({
          ...mainGame,
          variations: mainGame.variations?.map((item) =>
            item.id === activeVariation.id ? { ...item, moves } : item,
          ),
        });
      } else if (
        activeVariation ||
        ply < game.moves.length ||
        (!["Bebas", "Kustom"].includes(mainGame.source || "") &&
          mainGame.moves.length > 0)
      ) {
        const existing = mainGame.variations?.find(
          (item) =>
            item.forkPly === ply &&
            item.moves.slice(0, ply + 1).join(" ") === moves.join(" "),
        );
        if (existing) setActiveVariationId(existing.id);
        else {
          const id = crypto.randomUUID();
          setMainGame({
            ...mainGame,
            variations: [
              ...(mainGame.variations || []),
              { id, moves, forkPly: ply, parentId: activeVariation?.id },
            ],
          });
          setActiveVariationId(id);
        }
      } else {
        setMainGame({
          ...mainGame,
          moves,
          moveTimes: game.moveTimes?.slice(0, ply),
          moveDurations: game.moveDurations?.slice(0, ply),
          result: c.isCheckmate()
            ? c.turn() === "w"
              ? "0-1"
              : "1-0"
            : c.isDraw()
              ? "1/2-1/2"
              : "*",
        });
      }
      setPly(ply + 1);
      return true;
    } catch {
      return false;
    }
  }
  function undoFreeMove() {
    if (
      customEditing ||
      !["Bebas", "Kustom"].includes(mainGame.source || "") ||
      ply <= 0
    )
      return;
    stopReview();
    const nextPly = ply - 1;
    if (activeVariation) {
      if (nextPly <= activeVariation.forkPly) {
        setActiveVariationId(activeVariation.parentId);
      } else {
        const removed = new Set<string>();
        mainGame.variations?.forEach((branch) => {
          if (
            branch.parentId === activeVariation.id &&
            branch.forkPly >= nextPly
          )
            removed.add(branch.id);
        });
        let changed = true;
        while (changed) {
          changed = false;
          mainGame.variations?.forEach((branch) => {
            if (
              branch.parentId &&
              removed.has(branch.parentId) &&
              !removed.has(branch.id)
            ) {
              removed.add(branch.id);
              changed = true;
            }
          });
        }
        setMainGame({
          ...mainGame,
          variations: mainGame.variations
            ?.filter((branch) => !removed.has(branch.id))
            .map((branch) =>
              branch.id === activeVariation.id
                ? { ...branch, moves: branch.moves.slice(0, nextPly) }
                : branch,
            ),
        });
      }
    } else {
      const keep = new Set<string>();
      mainGame.variations?.forEach((branch) => {
        if (!branch.parentId && branch.forkPly <= nextPly) keep.add(branch.id);
      });
      let changed = true;
      while (changed) {
        changed = false;
        mainGame.variations?.forEach((branch) => {
          if (
            branch.parentId &&
            keep.has(branch.parentId) &&
            !keep.has(branch.id)
          ) {
            keep.add(branch.id);
            changed = true;
          }
        });
      }
      setMainGame({
        ...mainGame,
        moves: mainGame.moves.slice(0, nextPly),
        moveTimes: mainGame.moveTimes?.slice(0, nextPly),
        moveDurations: mainGame.moveDurations?.slice(0, nextPly),
        variations: mainGame.variations?.filter((branch) =>
          keep.has(branch.id),
        ),
        result: "*",
      });
    }
    setPly(nextPly);
  }
  const editSquare = (square: string, droppedPiece?: string, from?: string) => {
    const c = new Chess(game.startFen);
    const destination = c.get(square as import("chess.js").Square);
    if (destination?.type === "k") return;
    let nextFen: string | undefined;
    if (droppedPiece || editorPiece) {
      nextFen = updatePositionFen(
        game.startFen,
        square,
        droppedPiece || editorPiece,
      );
      setEditorPiece(undefined);
      setEditorSquare(undefined);
    } else if (from || editorSquare) {
      nextFen = updatePositionFen(
        game.startFen,
        square,
        undefined,
        from || editorSquare,
      );
      setEditorSquare(undefined);
    } else if (destination) {
      setEditorSquare(square);
      return;
    } else return;
    if (nextFen) {
      setGame({
        ...game,
        startFen: nextFen,
        moves: [],
        moveTimes: undefined,
        moveDurations: undefined,
        result: "*",
      });
      setPly(0);
    }
  };
  const deleteEditorSquare = () => {
    if (!editorSquare) return;
    const nextFen = updatePositionFen(game.startFen, editorSquare, "delete");
    if (nextFen)
      setGame({
        ...game,
        startFen: nextFen,
        moves: [],
        moveTimes: undefined,
        moveDurations: undefined,
        result: "*",
      });
    setEditorSquare(undefined);
    setPly(0);
  };
  const deleteDraggedPiece = (square: string) => {
    const nextFen = updatePositionFen(game.startFen, square, "delete");
    if (nextFen)
      setGame({
        ...game,
        startFen: nextFen,
        moves: [],
        moveTimes: undefined,
        moveDurations: undefined,
        result: "*",
      });
    setEditorSquare(undefined);
    setPly(0);
  };
  const resetEditor = () => {
    setGame({
      ...game,
      startFen: new Chess().fen(),
      moves: [],
      moveTimes: undefined,
      moveDurations: undefined,
      result: "*",
      event: "Analisis Bebas (Kustom)",
    });
    setEditorPiece(undefined);
    setEditorSquare(undefined);
    setPly(0);
  };
  async function runReview() {
    if (reviewing) {
      stopReview();
      return;
    }
    if (!history.length) {
      setError(
        "Mainkan beberapa langkah atau impor PGN untuk mengulas permainan.",
      );
      return;
    }
    const id = ++reviewId.current;
    const instance = new LocalEngine(settings.engine);
    reviewEngine.current = instance;
    setReviewing(true);
    setProgress(0);
    setError("");
    engine.current?.stop();
    try {
      await analyzeGame(game, instance, {
        shouldStop: () => id !== reviewId.current,
        onProgress: (items, completed, total) => {
          for (const item of items) {
            evaluationCache.current.set(item.before.fen, item.before);
            evaluationCache.current.set(item.after.fen, item.after);
          }
          setReview(bank => items.reduce(mergePositionReview, bank));
          setProgress(Math.round(completed / total * 100));
        },
      });
    } catch (e) {
      if (id === reviewId.current) setError((e as Error).message);
    } finally {
      instance.destroy();
      if (id === reviewId.current) {
        setReviewing(false);
        reviewEngine.current = null;
      }
    }
  }
  useEffect(() => {
    if (
      !autoReviewOnLoad ||
      autoReviewStarted.current ||
      customEditing ||
      status !== "ready"
    )
      return;
    autoReviewStarted.current = true;
    onAutoReviewStarted();
    void runReview();
  }, [autoReviewOnLoad, customEditing, status]);
  const playerClock = (color: "w" | "b") => {
    for (let i = Math.min(ply, history.length) - 1; i >= 0; i--) {
      if (history[i].color === color && game.moveTimes?.[i])
        return formatAnalysisClock(game.moveTimes[i]);
    }
    return "—";
  };
  const mainReview = useMemo(
    () =>
      retainReview(review, mainHistory).map((item) =>
        mainBookMoves[item.ply - 1]
          ? { ...item, annotation: "book" as const }
          : item,
      ),
    [review, mainHistory, mainBookMoves],
  );
  const scores = useMemo(
    () => gameAccuracy(mainGame, review),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mainGame.startFen, mainGame.moves, review],
  );
  const accuracy = (color: "w" | "b") => (color === "w" ? scores.white : scores.black) ?? "—";
  const coachText = currentBook
    ? `${currentMove.san} adalah Book Move dalam ${currentBook.name} (${currentBook.eco}).`
    : currentReview
      ? currentReview.annotation === "brilliant"
        ? `${currentReview.san} adalah langkah Brilian: pengorbanan material yang tetap kuat menurut Stockfish. Lihat variasi engine untuk memahami kelanjutannya.`
        : currentReview.annotation === "miss"
          ? `${currentReview.san} melewatkan peluang taktis untuk ${currentReview.before.cp * (currentReview.color === "w" ? 1 : -1) >= 200 ? "meraih keunggulan menang" : "mempertahankan keseimbangan"}. Pertimbangkan ${currentReview.bestSan}, lalu periksa kelanjutannya pada variasi engine.`
          : ["blunder", "mistake", "inaccuracy"].includes(
                currentReview.annotation,
              )
            ? `${currentReview.san} menurunkan estimasi peluang menang ${currentReview.loss.toFixed(1)} poin persentase. Pertimbangkan ${currentReview.bestSan}, lalu lihat variasi engine untuk memahami respons lawan.`
            : `${currentReview.san} ${currentReview.annotation === "best" ? "sesuai pilihan utama Stockfish" : "mempertahankan posisi dengan baik"}. ${currentMove?.isCapture() ? "Langkah ini menangkap buah lawan." : currentMove?.isKingsideCastle() || currentMove?.isQueensideCastle() ? "Rokade mengamankan raja dan mengaktifkan benteng." : "Lanjutkan dengan memeriksa ancaman lawan dan aktivitas buah."}`
      : position.isCheckmate()
        ? gameStatus(position)
        : result?.lines[0]
          ? `Stockfish menyarankan ${pvToSan(fen, result.lines[0].pv, 1)[0]}. ${position.isCheck() ? "Raja sedang skak: tangani ancaman terlebih dahulu." : material(fen) === 0 ? "Material seimbang. Perhatikan aktivitas buah dan keselamatan raja." : `Selisih material ${Math.abs(material(fen))} poin untuk ${material(fen) > 0 ? "putih" : "hitam"}. Evaluasi juga memperhitungkan posisi.`}`
          : currentMove
            ? "Stockfish sedang menilai langkah ini secara otomatis…"
            : "Mainkan langkah untuk melihat penilaian otomatis.";
  const notationProps = {
    moves: mainGame.moves,
    ply: activeVariation && ply > activeVariation.forkPly ? -1 : ply,
    onChange: (nextPly: number) => {
      stopReview();
      setActiveVariationId(undefined);
      setPly(nextPly);
    },
    review: mainReview,
    positionReviews: review,
    durations: moveDurations(mainGame),
    bookMoves: mainHistory.map((move) =>
      findBookMove(move.before, move.from + move.to + (move.promotion || "")),
    ),
    startFen: mainGame.startFen,
    variations: mainGame.variations || [],
    activeVariationId,
    variationPly: ply,
    onVariationChange: (id: string, nextPly: number) => {
      stopReview();
      setActiveVariationId(id);
      setPly(nextPly);
    },
  };
  const workspaceActions = (
<div className="workspace-actions">
          {mainGame.source === "Kustom" && !customEditing && (
            <button className="button secondary" onClick={() => {
              stopReview();
              setActiveVariationId(undefined);
              setPly(0);
              onCustomEditingChange(true);
            }}><Pencil size={16} /><span className="workspace-action-label">{t("Edit")}</span></button>
          )}
          {liveBroadcast && (
            <span
              className="home-live-badge analysis-live-badge"
              title={`${liveBroadcast.tournamentName} · ${liveBroadcast.roundName}`}
            >
              <span className="home-live-dot" aria-hidden="true" />
              LIVE
            </span>
          )}
          {t(
            !customEditing && (
              <button
                className="button secondary analysis-save-action"
                onClick={onSave}
                aria-label={t("Simpan")}
                title={
                  settings.enableShortcuts
                    ? t("Simpan") + " (Shift+S)"
                    : undefined
                }
                aria-keyshortcuts={
                  settings.enableShortcuts ? "Shift+S" : undefined
                }
              >
                <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
                <span className="workspace-action-label">{t(" Simpan")}</span>
              </button>
            ),
          )}
          <button
            className="button primary"
            onClick={onNewGame}
            aria-label={t("New Game")}
            title={
              settings.enableShortcuts
                ? t("New Game") + " (Shift+N)"
                : undefined
            }
            aria-keyshortcuts={settings.enableShortcuts ? "Shift+N" : undefined}
          >
            <Plus size={16} />
            <span className="workspace-action-label">{t(" New Game")}</span>
          </button>
          <button className="icon-button back-icon" onClick={onBackHome} aria-label={t("Kembali ke beranda analisis")} title={t("Kembali ke beranda analisis")}>
            <ArrowLeft size={16} />
          </button>
        </div>
  );
  return (
    <div ref={pageRef} className="page analysis-page viewport-board-layout">
      <div className="workspace-toolbar board-page-header">
        <div className="bot-player-header analysis-player-header">
          {!customEditing &&
            ([flipped ? "b" : "w", flipped ? "w" : "b"] as const).map(
              (color, index) => {
                const name = color === "w" ? game.white : game.black;
                const elo = color === "w" ? game.whiteElo : game.blackElo;
                const pieces = capturedBy(position, color);
                const advantage = material(fen) * (color === "w" ? 1 : -1);
                const clock = mainGame.moveTimes?.some(Boolean) ? (
                  <time
                    className={`chess-clock${!activeVariation && !position.isGameOver() && position.turn() === color ? " clock-active" : ""}`}
                    aria-label={t(
                      "Sisa waktu " + (color === "w" ? "putih" : "hitam"),
                    )}
                  >
                    {activeVariation ? "-:-:-" : playerClock(color)}
                  </time>
                ) : null;
                return (
                  <div
                    className={`bot-player ${index === 0 ? "human-player" : "opponent-player"}`}
                    key={color}
                  >
                    {index === 0 && clock}
                    <div className="bot-player-info">
                      <strong>
                        <span
                          className={"player-color player-color-" + color}
                          role="img"
                          aria-label={t(color === "w" ? "Putih" : "Hitam")}
                        />
                        <span className="bot-opponent-name" title={t(name)}>{t(name)}</span>
                        {elo && (
                          <small
                            className={index === 1 ? "player-desktop-rating bot-opponent-elo" : "player-desktop-rating"}
                          >
                            ({elo})
                          </small>
                        )}
                      </strong>
                      {elo && <small className="player-mobile-rating">({elo})</small>}
                      <div className="bot-captures" aria-label={t("Buah dimakan")}>
                        {pieces.length > 0 && <span className="captured-piece-icons">{pieces.map((piece, i) => (
                          <img key={i} src={pieceAsset(color === "w" ? "b" : "w", piece, settings.pieceTheme)} alt="" />
                        ))}</span>}
                        {advantage > 0 && <strong title={t("Keunggulan material")}>+{advantage}</strong>}
                      </div>
                    </div>
                    {index === 1 && clock}
                  </div>
                );
              },
            )}
        </div>
        {!mobileLayout && workspaceActions}
      </div>
      <div className="analysis-grid">
        <section className="board-section">
          <div className="board-and-eval">
            {settings.showEvalBar && (
              <EvalBar
                cp={evaluation?.cp}
                mate={evaluation?.mate}
                flipped={flipped}
                active={!!evaluation}
                pending={!!evaluation && !result}
              />
            )}
            <div
              className={`board-main${activeVariation ? " is-variation" : ""}`}
            >
              <Board
                fen={fen}
                flipped={flipped}
                onMove={playMove}
                disabled={customEditing}
                editMode={customEditing}
                onEditSquare={editSquare}
                onDeleteDropSquare={deleteDraggedPiece}
                lastMove={currentMove}
                annotation={
                  settings.showPieceAnnotation && !customEditing
                    ? currentBook
                      ? "book"
                      : currentReview?.annotation
                    : undefined
                }
                arrow={
                  settings.showArrows
                    ? result?.lines
                        .slice(0, settings.multiPV)
                        .map((line) => line.pv[0])
                    : undefined
                }
                theme={settings.boardTheme}
              />
            </div>
          </div>
          <div className="analysis-board-control-row">
          <NavigationControls
            leadingActions={mobileLayout && !customEditing ? (
              <IconButton label={t("Simpan")} onClick={onSave}><Bookmark size={16} fill={isSaved ? "currentColor" : "none"} /></IconButton>
            ) : undefined}
            trailingActions={mobileLayout ? (
              <>
                {mainGame.source === "Kustom" && !customEditing && <IconButton label={t("Edit")} onClick={() => {
                  stopReview();
                  setActiveVariationId(undefined);
                  setPly(0);
                  onCustomEditingChange(true);
                }}><Pencil size={16} /></IconButton>}
                <button className="button primary icon-button" aria-label={t("New Game")} title={t("New Game")} onClick={onNewGame}><Plus size={16} /></button>
                <IconButton label={t("Kembali ke beranda analisis")} onClick={onBackHome}><ArrowLeft size={16} /></IconButton>
              </>
            ) : undefined}
            enableShortcuts={settings.enableShortcuts}
            ply={ply}
            total={game.moves.length}
            outsideNotation={!!activeVariation}
            onReturnToMain={() => {
              stopReview();
              setActiveVariationId(undefined);
              setPly(mainlineReturnPly(mainGame, activeVariation));
            }}
            onChange={setPly}
            onFlip={() => setFlipped((f) => !f)}
            actions={
              !customEditing &&
              ["Bebas", "Kustom"].includes(mainGame.source || "") ? (
                <IconButton
                  label={t("Ulang langkah")}
                  onClick={undoFreeMove}
                  disabled={ply <= 0}
                >
                  <Undo2 size={16} />
                </IconButton>
              ) : undefined
            }
          />
          </div>
        </section>
        <div className="analysis-sidebar">
          <div className="analysis-sidebar-content">
            <aside
              className={`analysis-panel${tab === "review" && !customEditing ? " is-review" : ""}`}
            >
              <div className="panel-tabs">
                {t(
                  (customEditing
                    ? [["editor", "Atur buah"]]
                    : [
                        ["review", "Ulasan"],
                        ["engine", "Engine"],
                        ["notes", "Catatan"],
                        ["options", "Opsi"],
                      ]
                  ).map(([value, label]) => (
                    <button
                      className={tab === value ? "active" : ""}
                      key={value}
                      onClick={() => setTab(value)}
                    >
                      {t(label)}
                    </button>
                  )),
                )}
              </div>
              {t(
                !customEditing && (error || engineError) && (
                  <div className="error-message" role="alert">
                    {t(error || engineError)}
                    <button onClick={() => setError("")}>{t("×")}</button>
                  </div>
                ),
              )}
              {t(
                tab === "review" && !customEditing && (
                  <>
                    <div className="review-overview">
                      <div className="review-overview-heading">
                        <div className="section-label">
                          {t("AKURASI PERMAINAN")}
                          {t(" ")}
                        </div>
                        {status === "ready" && game.moves.length > 0 && (
                          <button
                            className="text-button review-action-button desktop-review-action"
                            onClick={runReview}
                          >
                            {t(
                              reviewing ? (
                                <>
                                  <span>{t("Hentikan ulasan")}</span>
                                  <span>
                                    {t(progress)}
                                    {t("%")}
                                  </span>
                                </>
                              ) : (
                                <span>{t("Analisis ulang")}</span>
                              ),
                            )}
                          </button>
                        )}
                      </div>
                      <div className="accuracy-scores">
                        <div>
                          <span className="color-dot white" />
                          <span>{t("Putih")}</span>
                          <strong>
                            {t(accuracy("w"))}
                            <small>{t("%")}</small>
                          </strong>
                        </div>
                        <span className="score-divider" />
                        <div>
                          <span className="color-dot black" />
                          <span>{t("Hitam")}</span>
                          <strong>
                            {t(accuracy("b"))}
                            <small>{t("%")}</small>
                          </strong>
                        </div>
                        {status === "ready" && game.moves.length > 0 && (
                          <button
                            className="text-button review-action-button mobile-review-action"
                            onClick={runReview}
                          >
                            {t(reviewing ? "Hentikan ulasan" : "Analisis ulang")}
                          </button>
                        )}
                      </div>
                      {t(
                        reviewing && (
                          <div className="review-progress">
                            <span style={{ width: `${progress}%` }} />
                          </div>
                        ),
                      )}
                    </div>
                    <div className="notation-heading">
                      <Title as="span">{t("Notasi permainan")}</Title>
                      <span>
                        {t(mainGame.moves.length)}
                        {t(" ply")}
                        {t(
                          activeVariation
                            ? " · Variasi " +
                                ((mainGame.variations?.findIndex(
                                  (item) => item.id === activeVariation.id,
                                ) ?? 0) +
                                  1)
                            : "",
                        )}
                      </span>
                    </div>
                    <MoveList {...notationProps} />
                    {settings.showCoachNotes !== false && <div className="coach-card">
                      <div className="coach-label">
                        <span className="coach-avatar">
                          {t(
                            currentBook ? (
                              <BookOpen size={17} />
                            ) : (
                              <Lightbulb size={17} />
                            ),
                          )}
                        </span>
                        <strong>
                          {t(
                            currentBook
                              ? "Book Move"
                              : currentReview
                                ? LABELS[currentReview.annotation].label
                                : currentMove
                                  ? "Menilai langkah…"
                                  : "Catatan pelatih",
                          )}
                        </strong>
                        {t(
                          (currentBook || currentReview) && (
                            <span className="coach-move">
                              {currentMove && <NotationMove san={currentMove.san} color={currentMove.color} />}
                            </span>
                          ),
                        )}
                      </div>
                      <p><NotationText text={t(coachText)} moves={[
                        { san: currentMove?.san, color: currentMove?.color || "w" },
                        { san: currentReview?.bestSan, color: currentReview?.color || "w" },
                        { san: result?.lines[0] ? pvToSan(fen, result.lines[0].pv, 1)[0] : undefined, color: position.turn() },
                      ]} /></p>
                    </div>}
                  </>
                ),
              )}
              {t(
                tab === "engine" && !customEditing && (
                  <div className="engine-details">
                    <div className="line-heading">
                      <Title as="h3">{t("Variasi terbaik")}</Title>
                    </div>
                    {t(
                      result?.lines.length ? (
                        result.lines.map((line, i) => (
                          <button
                            className="engine-line"
                            key={i}
                            onClick={() => {
                              const uci = line.pv[0];
                              if (uci)
                                playMove(
                                  uci.slice(0, 2),
                                  uci.slice(2, 4),
                                  uci[4],
                                );
                            }}
                          >
                            <span className="line-index">{t(i + 1)}</span>
                            <div>
                              <div className="engine-line-meta">
                                <strong>
                                  {t(formatEval(line.cp, line.mate))}
                                </strong>
                                <span className="variation-depth">
                                  {t("depth ")}
                                  {t(line.depth)}
                                </span>
                              </div>
                              <p>
                                <NotationLine
                                  moves={pvToSan(fen, line.pv, 8)}
                                  turn={position.turn()}
                                />
                              </p>
                            </div>
                            <ArrowRight size={15} />
                          </button>
                        ))
                      ) : (
                        <div className="empty-inline">
                          {t(
                            position.isGameOver()
                              ? gameStatus(position)
                              : !settings.liveEngine
                                ? "Aktifkan live engine di tab Opsi untuk menganalisis posisi."
                                : "Engine sedang menyiapkan variasi…",
                          )}
                        </div>
                      ),
                    )}
                    <div className="notation-heading">
                      <Title as="span">{t("Notasi permainan")}</Title>
                      <span>
                        {t(mainGame.moves.length)}
                        {t(" ply")}
                        {t(
                          activeVariation
                            ? " · Variasi " +
                                ((mainGame.variations?.findIndex(
                                  (item) => item.id === activeVariation.id,
                                ) ?? 0) +
                                  1)
                            : "",
                        )}
                      </span>
                    </div>
                    <MoveList {...notationProps} />
                  </div>
                ),
              )}
              {t(
                customEditing && (
                  <div className="piece-editor">
                    <div className="piece-editor-turn">
                      <strong>{t("Giliran pertama")}</strong>
                      <div
                        className="segmented"
                        role="group"
                        aria-label={t("Giliran pertama")}
                      >
                        {(["w", "b"] as const).map((color) => (
                          <button
                            key={color}
                            type="button"
                            className={
                              game.startFen.split(" ")[1] === color
                                ? "active"
                                : ""
                            }
                            aria-pressed={game.startFen.split(" ")[1] === color}
                            onClick={() => {
                              const fields = game.startFen.split(" ");
                              fields[1] = color;
                              fields[3] = "-";
                              fields[4] = "0";
                              setGame({ ...game, startFen: fields.join(" ") });
                            }}
                          >
                            {t(color === "w" ? "Putih" : "Hitam")}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p>
                      {t(
                        "Pilih buah lalu klik petak, atau seret buah ke papan.",
                      )}
                    </p>
                    {t(
                      ["w", "b"].map((color) => (
                        <div className="piece-editor-group" key={color}>
                          <strong>
                            {t(color === "w" ? "Putih" : "Hitam")}
                          </strong>
                          <div>
                            {t(
                              ["q", "r", "b", "n", "p"].map((type) => {
                                const code =
                                  color === "w" ? type.toUpperCase() : type;
                                const names: Record<string, string> = {
                                  q: "Menteri",
                                  r: "Benteng",
                                  b: "Gajah",
                                  n: "Kuda",
                                  p: "Pion",
                                };
                                return (
                                  <button
                                    key={code}
                                    aria-label={t(
                                      (color === "w" ? "Putih " : "Hitam ") +
                                        names[type],
                                    )}
                                    className={
                                      editorPiece === code ? "active" : ""
                                    }
                                    draggable
                                    onDragStart={(e) =>
                                      e.dataTransfer.setData(
                                        "application/x-kuda-piece",
                                        code,
                                      )
                                    }
                                    onClick={() => {
                                      setEditorPiece(code);
                                      setEditorSquare(undefined);
                                    }}
                                  >
                                    <img
                                      src={pieceAsset(color, type, settings.pieceTheme)}
                                      alt={t("")}
                                    />
                                  </button>
                                );
                              }),
                            )}
                          </div>
                        </div>
                      )),
                    )}
                    <p>
                      {t(
                        editorSquare
                          ? "Petak " + editorSquare + " dipilih"
                          : editorPiece
                            ? "Buah siap diletakkan"
                            : "Pilih petak berisi buah untuk menghapusnya",
                      )}
                    </p>
                    <div className="piece-editor-actions">
                      <button
                        className="button secondary"
                        disabled={
                          !editorSquare ||
                          new Chess(game.startFen).get(
                            editorSquare as import("chess.js").Square,
                          )?.type === "k"
                        }
                        onClick={deleteEditorSquare}
                      >
                        <Trash2 size={15} />
                        {t(" Hapus buah")}
                      </button>
                      <button
                        className="button secondary"
                        onClick={resetEditor}
                      >
                        <RotateCcw size={15} />
                        {t(" Reset")}
                      </button>
                    </div>
                    {customFenWarning && (
                      <div className="error-message" role="alert">
                        {t(customFenWarning)}
                      </div>
                    )}
                    <button
                      className="button primary"
                      onClick={() => {
                        onCustomEditingChange(false);
                        setEditorPiece(undefined);
                        setEditorSquare(undefined);
                        setTab("review");
                      }}
                    >
                      {t("Selesai mengatur")}
                    </button>
                  </div>
                ),
              )}
              {t(
                tab === "options" && !customEditing && (
                  <EngineOptions
                    value={settings}
                    evaluationBar={{
                      checked: settings.showEvalBar,
                      onChange: (showEvalBar) =>
                        onSettingsChange({ ...settings, showEvalBar }),
                    }}
                    coachNotes={{
                      checked: settings.showCoachNotes !== false,
                      onChange: (showCoachNotes) =>
                        onSettingsChange({ ...settings, showCoachNotes }),
                    }}
                    shortcuts={settings.enableShortcuts}
                    onChange={(value) => {
                      if (value.engine !== settings.engine) {
                        stopReview();
                        setEvaluation(undefined);
                        evaluationCache.current.clear();
                      }
                      onSettingsChange({ ...settings, ...value });
                    }}
                  />
                ),
              )}
              {t(
                tab === "notes" && !customEditing && (
                  <div className="notes-panel">
                    <textarea
                      id="position-note"
                      aria-label={t("Catatan")}
                      value={notes[fen] ?? ""}
                      onChange={(e) =>
                        setNotes((n) => ({ ...n, [fen]: e.target.value }))
                      }
                      placeholder={t(
                        "Apa rencanamu? Ancaman apa yang perlu diperhatikan?",
                      )}
                      rows={9}
                    />
                    <button
                      className="text-button notes-export-action"
                      onClick={() =>
                        downloadFile(
                          "kuda-catatan.txt",
                          `FEN: ${fen}\n\n${notes[fen] ?? ""}`,
                        )
                      }
                    >
                      <ArrowDownToLine size={15} />
                      {t("Ekspor catatan")}
                    </button>
                  </div>
                ),
              )}
            </aside>
            <section className="eval-chart-card">
              <div className="card-heading">
                <div>
                  <TrendingUp size={16} />
                  <Title as="h3">{t("Alur permainan")}</Title>
                </div>
                {t(activeVariation && <span>{t("Keluar dari notasi")}</span>)}
              </div>
              <EvaluationChart
                review={mainReview}
                total={mainGame.moves.length}
                ply={ply}
                showMoveIndicator={!activeVariation}
                onSelect={notationProps.onChange}
              />
            </section>
          </div>
          {mobileLayout && <CopyGameActions fen={fen} getPgn={() => toPgn(game)} />}
        </div>
        <div className="board-under">
          {settings.enableShortcuts && (
            <>
              <div
                className="board-shortcut-hints"
                role="group"
                aria-label={t("Pintasan analisis")}
              >
                <NavigationShortcutHint />
                <span>
                  <kbd>F</kbd> {t("Balik papan")}
                </span>
                {ANALYSIS_SHORTCUTS.filter(
                  (shortcut) =>
                    !shortcut.shift &&
                    (!("setting" in shortcut) ||
                      shortcut.setting === "liveEngine" ||
                      settings.liveEngine),
                ).map((shortcut) => (
                  <span key={shortcut.key}>
                    <kbd>{shortcut.display}</kbd>
                    {"hint" in shortcut ? t(shortcut.hint) : null}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
        {!mobileLayout && <CopyGameActions fen={fen} getPgn={() => toPgn(game)} />}
      </div>
      {keyboardToast && (
        <div
          className="toast keyboard-toggle-toast"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <kbd>{keyboardToast.key}</kbd>
          <div className="keyboard-toggle-copy">
            <span>{t(keyboardToast.label)}</span>
            <strong>{t(keyboardToast.enabled ? "Aktif" : "Nonaktif")}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

function EvaluationChart({
  review,
  total,
  ply,
  showMoveIndicator = true,
  onSelect,
}: {
  review: ReviewMove[];
  total: number;
  ply: number;
  onSelect: (n: number) => void;
  showMoveIndicator?: boolean;
}) {
  const { t } = useI18n();

  const { values, segments } = reviewSegments(review);
  const x = (i: number) => 10 + (i / Math.max(1, total)) * 780;
  const y = (cp: number) => 55 - 39 * Math.tanh(cp / 400);
  return (
    <div className="eval-chart">
      <svg
        viewBox="0 0 800 110"
        preserveAspectRatio="none"
        aria-label={t("Grafik evaluasi permainan")}
      >
        <defs>
          <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78a38d" stopOpacity=".3" />
            <stop offset="100%" stopColor="#78a38d" stopOpacity=".02" />
          </linearGradient>
        </defs>
        <line
          x1="10"
          x2="790"
          y1="55"
          y2="55"
          stroke="#dfe4dc"
          strokeDasharray="4 5"
        />
        {t(
          segments.map((segment, index) => {
            const path = segment
              .map((point) => `${x(point.ply)},${y(point.cp)}`)
              .join(" ");
            return (
              <g key={index}>
                <polygon
                  points={`${x(segment[0].ply)},100 ${path} ${x(segment.at(-1)!.ply)},100`}
                  fill="url(#chart-fill)"
                />
                <polyline
                  points={path}
                  fill="none"
                  stroke="#5b8e72"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            );
          }),
        )}
        {t(
          showMoveIndicator && (
            <line
              x1={x(ply)}
              x2={x(ply)}
              y1="9"
              y2="99"
              stroke="#9da799"
              strokeDasharray="3 3"
            />
          ),
        )}
        {t(
          review
            .filter((item) =>
              [
                "best",
                "brilliant",
                "inaccuracy",
                "mistake",
                "blunder",
                "miss",
              ].includes(item.annotation),
            )
            .map((item) => (
              <circle
                key={`${item.ply}-${item.annotation}`}
                className="evaluation-marker"
                cx={x(item.ply)}
                cy={y(values.get(item.ply) ?? item.after.cp)}
                r="4"
                style={{ fill: LABELS[item.annotation].color }}
                stroke="white"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              >
                <title>
                  {t(`${LABELS[item.annotation].label}: ${item.san}`)}
                </title>
              </circle>
            )),
        )}
      </svg>
      {t(
        !review.length && (
          <div className="chart-empty">
            {t("Jalankan analisis untuk melihat perjalanan permainan.")}
          </div>
        ),
      )}
      <div className="chart-scrubber">
        {t(
          Array.from({ length: total + 1 }, (_, i) => (
            <button
              key={i}
              aria-label={t(`Lihat posisi ply ${i}`)}
              title={t(`Ply ${i}`)}
              onClick={() => onSelect(i)}
            />
          )),
        )}
      </div>
    </div>
  );
}
