import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import { LESSONS, PUZZLES } from "./content";
import { ACADEMY_LESSONS, ACADEMY_MODULES, ACADEMY_ENGLISH } from "./academy";

describe("academy curriculum", () => {
  it("preserves existing lesson IDs and provides seven populated learning paths", () => {
    expect(LESSONS).toHaveLength(40);
    expect(new Set(LESSONS.map((lesson) => lesson.id)).size).toBe(
      LESSONS.length,
    );
    for (const id of [
      "center",
      "development",
      "castling",
      "fork",
      "pin",
      "backrank",
      "promotion",
      "en-passant",
      "opera",
    ])
      expect(LESSONS.some((lesson) => lesson.id === id)).toBe(true);
    for (const module of ACADEMY_MODULES)
      expect(
        LESSONS.filter((lesson) => lesson.category === module.category).length,
      ).toBeGreaterThan(0);
  });
  it("starts with both pawn lessons and places the rook immediately after the knight", () => {
    expect(LESSONS.slice(0, 2).map((lesson) => lesson.id)).toEqual([
      "pawn-first-step",
      "pawn-capture",
    ]);
    const knightIndex = LESSONS.findIndex(
      (lesson) => lesson.id === "knight-jumps",
    );
    expect(LESSONS[knightIndex + 1].id).toBe("rook-routes");
  });
  it.each(LESSONS)(
    "has 3 distinct, legal variations where the opponent moves first: $id",
    (lesson) => {
      expect(lesson.variations).toBeDefined();
      expect(lesson.variations!.length).toBeGreaterThanOrEqual(3);
      const boards = new Set<string>();
      for (const variation of lesson.variations!) {
        const before = new Chess(variation.initialFen);
        const opponent = before.turn();
        const learner = opponent === "w" ? "b" : "w";
        const learnerKing = before.findPiece({ color: learner, type: "k" })[0];
        expect(before.isAttacked(learnerKing, opponent)).toBe(false);

        const setup = before.move(variation.setupMove);
        expect(setup.san).toBe(variation.setupMove);
        expect(before.fen()).toBe(variation.fen);
        expect(before.turn()).toBe(learner);

        const boardPart = variation.fen.split(" ")[0];
        expect(boards.has(boardPart)).toBe(false);
        boards.add(boardPart);

        const chess = new Chess(variation.fen);
        for (const san of variation.solution) {
          const move = chess.move(san);
          expect(move.san).toBe(san);
        }
        expect(chess.turn()).toBe(opponent);
        if (variation.solution.at(-1)?.endsWith("#"))
          expect(chess.isCheckmate()).toBe(true);
      }
    },
  );
  it("keeps skewer variations sound so the enemy king cannot capture the skewering piece", () => {
    const skewer = LESSONS.find((lesson) => lesson.id === "skewer")!;
    for (const variation of skewer.variations!) {
      const chess = new Chess(variation.fen);
      const first = chess.move(variation.solution[0]);
      const legalReplies = chess.moves({ verbose: true });
      expect(legalReplies.some((reply) => reply.to === first.to)).toBe(false);
    }
  });
  it("avoids stalemate through the taught rook underpromotion across all variations", () => {
    const lesson = LESSONS.find((lesson) => lesson.id === "avoid-stalemate")!;
    for (const variation of lesson.variations!) {
      const queenSan = variation.solution[0].replace("=R", "=Q");
      const queen = new Chess(variation.fen);
      queen.move(queenSan);
      expect(queen.isStalemate()).toBe(true);
      const rook = new Chess(variation.fen);
      rook.move(variation.solution[0]);
      expect(rook.isGameOver()).toBe(false);
    }
  });
  it("keeps both languages complete for every lesson and variation", () => {
    for (const lesson of LESSONS) {
      expect(lesson.theory.length).toBeGreaterThanOrEqual(3);
      for (const variation of lesson.variations ?? []) {
        expect(ACADEMY_ENGLISH[variation.hint]?.length).toBeGreaterThan(0);
        expect(ACADEMY_ENGLISH[variation.explanation]?.length).toBeGreaterThan(
          0,
        );
      }
    }
    for (const lesson of ACADEMY_LESSONS) {
      for (const text of [
        lesson.title,
        lesson.description,
        lesson.hint,
        lesson.explanation,
        ...lesson.theory,
      ])
        expect(ACADEMY_ENGLISH[text]?.length).toBeGreaterThan(0);
    }
  });
  it("does not change legacy sample puzzles when lessons are reordered", () => {
    expect(PUZZLES.find((p) => p.id === "p-backrank")?.solution).toEqual([
      "Re8#",
    ]);
    expect(PUZZLES.find((p) => p.id === "p-fork")?.solution).toEqual(["Nc7+"]);
    expect(PUZZLES.find((p) => p.id === "p-opera")?.solution).toEqual([
      "Qb8+",
      "Nxb8",
      "Rd8#",
    ]);
  });
});
