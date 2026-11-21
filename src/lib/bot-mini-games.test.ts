import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import {
  BOT_MINI_GAMES,
  MINI_GAME_CATEGORIES,
  miniGamePosition,
} from "./bot-mini-games";
import { newBotSession, restoreBotSession, startBotSession } from "./bot-game";
import { parseGame, toPgn } from "./chess";

describe("bot endgame mini games", () => {
  it("covers every requested category and all six checkmate themes", () => {
    expect(new Set(BOT_MINI_GAMES.map((game) => game.id)).size).toBe(
      BOT_MINI_GAMES.length,
    );
    for (const category of MINI_GAME_CATEGORIES) {
      expect(
        BOT_MINI_GAMES.filter((game) => game.category === category.id).length,
      ).toBeGreaterThanOrEqual(2);
    }
    expect(
      BOT_MINI_GAMES.filter((game) => game.category === "checkmates").map(
        (game) => game.id,
      ),
    ).toEqual([
      "two-rooks-mate",
      "queen-mate",
      "rook-mate",
      "two-bishops-mate",
      "bishop-knight-mate",
      "queen-vs-rook",
    ]);
  });

  it.each(BOT_MINI_GAMES)(
    "$id starts legally for either trainee color and survives export",
    (game) => {
      for (const color of ["w", "b"] as const) {
        const chess = miniGamePosition(game.id, color);
        expect(chess.turn()).toBe(color);
        expect(chess.isGameOver()).toBe(false);
        const pieces = chess
          .board()
          .flat()
          .filter((piece) => piece !== null);
        const enemyKing = pieces.find(
          (piece) => piece.type === "k" && piece.color !== color,
        )!;
        // A legal position cannot leave the player who just moved in check.
        expect(chess.isAttacked(enemyKing.square, color)).toBe(false);
        expect(pieces.filter((piece) => piece.type === "k")).toHaveLength(2);
        expect(chess.getHeaders().SetUp).toBe("1");
        // These are endgame technique exercises, not accidental mate-in-one puzzles.
        for (const move of chess.moves()) {
          chess.move(move);
          expect(chess.isCheckmate()).toBe(false);
          chess.undo();
        }
        const startFen = chess.fen();
        const whiteMaterial = pieces
          .filter((piece) => piece.color === color)
          .map((piece) => piece.type)
          .sort();
        const canonical = new Chess(game.fen)
          .board()
          .flat()
          .filter((piece) => piece?.color === "w")
          .map((piece) => piece!.type)
          .sort();
        expect(whiteMaterial).toEqual(canonical);
        chess.move(chess.moves()[0]);
        const parsed = parseGame(chess.pgn());
        expect(parsed.startFen).toBe(startFen);
        const restored = new Chess();
        restored.loadPgn(toPgn(parsed));
        expect(restored.fen()).toBe(chess.fen());
        restored.undo();
        expect(restored.fen()).toBe(startFen);
      }
    },
  );

  it("uses opposite-colored bishops in the two-bishop mate", () => {
    const squares = miniGamePosition("two-bishops-mate", "w")
      .board()
      .flat()
      .filter((piece) => piece?.type === "b")
      .map((piece) => piece!.square);
    expect(new Chess().squareColor(squares[0])).not.toBe(
      new Chess().squareColor(squares[1]),
    );
  });

  it("keeps the selected position, clocks and moves across reload and restart", () => {
    const selected = {
      ...newBotSession(),
      miniGame: "lucena",
      side: "b" as const,
      level: 3,
      control: { seconds: 0, increment: 0 },
    };
    const session = startBotSession(selected, "b");
    const chess = new Chess();
    chess.loadPgn(session.pgn);
    const fen = chess.fen();
    chess.move(chess.moves()[0]);
    const restored = restoreBotSession({
      ...session,
      pgn: chess.pgn(),
      moveDurations: [4.2],
    });
    expect(restored.miniGame).toBe("lucena");
    expect(restored.moveDurations).toEqual([4.2]);
    expect(startBotSession(restored, restored.human)).toMatchObject({
      ...session,
      pgn: session.pgn,
    });
    const restarted = new Chess();
    restarted.loadPgn(startBotSession(restored, restored.human).pgn);
    expect(restarted.fen()).toBe(fen);
  });

  it("migrates old sessions and retains normal full games for either color", () => {
    expect(
      restoreBotSession({ ...newBotSession(), miniGame: undefined }).miniGame,
    ).toBeNull();
    expect(
      restoreBotSession({ ...newBotSession(), miniGame: "missing" }).miniGame,
    ).toBeNull();
    for (const color of ["w", "b"] as const) {
      expect(miniGamePosition(null, color).fen()).toBe(new Chess().fen());
      expect(startBotSession(newBotSession(), color).human).toBe(color);
    }
  });
});
