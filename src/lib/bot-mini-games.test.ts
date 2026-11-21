import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import {
  BOT_MINI_GAMES,
  MINI_GAME_CATEGORIES,
  miniGamePosition,
  miniGamePositionIndex,
  nextMiniGamePosition,
} from "./bot-mini-games";
import { newBotSession, restoreBotSession, startBotSession } from "./bot-game";
import { parseGame, toPgn } from "./chess";
import tablebaseAudit from "../../docs/mini-game-tablebase-audit.json";
import engineAudit from "../../docs/mini-game-engine-audit.json";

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

  it.each(
    BOT_MINI_GAMES.flatMap((game) =>
      game.positions.map((fen, index) => ({
        game,
        fen,
        index,
        label: `${game.id} / ${index + 1}`,
      })),
    ),
  )(
    "$label starts legally for either trainee color and survives export",
    ({ game, fen, index }) => {
      for (const color of ["w", "b"] as const) {
        const chess = miniGamePosition(game.id, color, index);
        expect(chess.turn()).toBe(color);
        expect(chess.isGameOver()).toBe(false);
        expect(chess.isCheck()).toBe(false);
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
        const canonical = new Chess(fen)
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

  it.each([0, 1, 2, 3, 4])(
    "uses opposite-colored bishops in two-bishop position %s",
    (index) => {
      const squares = miniGamePosition("two-bishops-mate", "w", index)
        .board()
        .flat()
        .filter((piece) => piece?.type === "b")
        .map((piece) => piece!.square);
      expect(new Chess().squareColor(squares[0])).not.toBe(
        new Chess().squareColor(squares[1]),
      );
    },
  );

  it("keeps the current setup on reload and randomizes it when starting again", () => {
    const selected = {
      ...newBotSession(),
      miniGame: "lucena",
      miniGamePosition: 3,
      side: "b" as const,
      level: 3,
      control: { seconds: 0, increment: 0 },
    };
    const session = startBotSession(selected, "b", () => 0.75);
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
    expect(restored.miniGamePosition).toBe(session.miniGamePosition);
    expect(restored.moveDurations).toEqual([4.2]);
    const restart = startBotSession(restored, restored.human, () => 0.25);
    expect(restart.miniGamePosition).not.toBe(session.miniGamePosition);
    expect(restart).toMatchObject({
      human: "b",
      level: 3,
      clocks: { w: 0, b: 0 },
      moveDurations: [],
    });
    const restarted = new Chess();
    restarted.loadPgn(restart.pgn);
    expect(restarted.fen()).not.toBe(fen);
    const reloaded = new Chess();
    reloaded.loadPgn(restored.pgn);
    reloaded.undo();
    expect(reloaded.fen()).toBe(fen);
  });

  it("has five distinct setups for each of the 29 themes", () => {
    expect(BOT_MINI_GAMES).toHaveLength(29);
    const all = BOT_MINI_GAMES.flatMap((game) => game.positions);
    expect(all).toHaveLength(145);
    expect(new Set(all).size).toBe(145);
    for (const game of BOT_MINI_GAMES) expect(game.positions).toHaveLength(5);
    expect(
      BOT_MINI_GAMES.filter((game) => game.category === "pawn").map(
        (game) => game.name.en,
      ),
    ).toEqual([
      "Winning King and Pawn",
      "Drawn King and Pawn",
      "Intermediate Wins",
      "Intermediate Draws",
      "Advanced Wins",
      "Advanced Draws",
    ]);
    const expected = {
      minor: [
        "Bishop",
        "Knight",
        "Knight vs Bishop",
        "Knight vs Pawns",
        "Bishop vs Pawns",
      ],
      rook: ["Winning Rook Endings", "Drawn Rook Endings", "Rook vs Pawns"],
      queen: [
        "Basic Queen Endings",
        "Defending Queen Endings",
        "Advanced Queen Endings",
        "Queen vs Pawns",
      ],
      imbalances: [
        "Rook vs Minor Piece",
        "Rook vs Two Minor Pieces",
        "Queen vs Two Rooks",
        "Basic Imbalances",
        "Advanced Imbalances",
      ],
    };
    for (const [category, names] of Object.entries(expected)) {
      expect(
        BOT_MINI_GAMES.filter((game) => game.category === category).map(
          (game) => game.name.en,
        ),
      ).toEqual(names);
    }
  });

  it("uses verified tablebase outcomes for every winning and drawn setup with up to seven pieces", () => {
    const audited = new Map(
      tablebaseAudit.positions.map((position) => [position.fen, position]),
    );
    let checked = 0;
    for (const game of BOT_MINI_GAMES)
      for (const fen of game.positions) {
        if (new Chess(fen).board().flat().filter(Boolean).length > 7) continue;
        const row = audited.get(fen);
        expect(row, `${game.id}: missing tablebase audit`).toBeDefined();
        if (game.target === "draw" || game.target === "win")
          expect(row?.category).toBe(game.target);
        else expect(["win", "draw"]).toContain(row?.category);
        checked++;
      }
    expect(checked).toBe(120);
  });

  it("has an engine audit for every larger practical setup", () => {
    const audited = new Map(
      engineAudit.positions.map((position) => [position.fen, position]),
    );
    let checked = 0;
    for (const game of BOT_MINI_GAMES)
      for (const fen of game.positions) {
        if (new Chess(fen).board().flat().filter(Boolean).length <= 7) continue;
        const row = audited.get(fen);
        expect(row, `${game.id}: missing engine audit`).toBeDefined();
        expect(row?.depth).toBeGreaterThanOrEqual(16);
        expect(row?.type).toBe("cp");
        checked++;
      }
    expect(checked).toBe(25);
  });

  it("changes the position without an immediate repeat and can select every alternative", () => {
    for (const game of BOT_MINI_GAMES)
      for (let current = 0; current < 5; current++) {
        const choices = [0, 0.25, 0.5, 0.75].map((random) =>
          nextMiniGamePosition(game.id, current, () => random),
        );
        expect(choices).not.toContain(current);
        expect(new Set(choices).size).toBe(4);
      }
    expect(nextMiniGamePosition(null, 0)).toBe(0);
  });

  it("migrates missing, corrupt and out-of-range position indices safely", () => {
    for (const index of [undefined, NaN, -1, 5, 1.5, "2"]) {
      expect(miniGamePositionIndex("lucena", index)).toBe(0);
      expect(
        restoreBotSession({
          ...newBotSession(),
          miniGame: "lucena",
          miniGamePosition: index,
        }).miniGamePosition,
      ).toBe(0);
    }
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
