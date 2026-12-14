import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import { LESSONS } from "../data/content";
import { isAcceptableAcademyMove } from "./academy-validation";

function testMove(lessonId: string, variationIndex: number, san: string) {
  const lesson = LESSONS.find((item) => item.id === lessonId)!;
  const variation = lesson.variations![variationIndex];
  const before = new Chess(variation.fen);
  const after = new Chess(variation.fen);
  const move = after.move(san);
  return isAcceptableAcademyMove(lessonId, before, move, after);
}

describe("academy flexible move validation", () => {
  it("accepts any legal pawn advance in pawn-first-step even if not engine-best", () => {
    expect(testMove("pawn-first-step", 0, "a4")).toBe(true);
    expect(testMove("pawn-first-step", 0, "h3")).toBe(true);
    expect(testMove("pawn-first-step", 0, "d4")).toBe(true);
    expect(testMove("pawn-first-step", 0, "Nc3")).toBe(false);
  });

  it("accepts any legal piece move for piece-movement lessons", () => {
    expect(testMove("bishop-diagonals", 0, "Bb5")).toBe(true);
    expect(testMove("bishop-diagonals", 0, "g3")).toBe(false);
    expect(testMove("knight-jumps", 0, "Nc3")).toBe(true);
    expect(testMove("knight-jumps", 0, "e4")).toBe(false);
    expect(testMove("rook-routes", 0, "Rb1")).toBe(true);
    expect(testMove("queen-routes", 0, "Qd4")).toBe(true);
    expect(testMove("king-steps", 0, "Kf2")).toBe(true);
  });

  it("accepts any promotion piece in promotion, but rejects stalemate in avoid-stalemate", () => {
    expect(testMove("promotion", 0, "a8=N")).toBe(true);
    expect(testMove("promotion", 0, "a8=R")).toBe(true);
    expect(testMove("avoid-stalemate", 0, "c8=Q")).toBe(false);
    expect(testMove("avoid-stalemate", 0, "c8=R")).toBe(true);
  });

  it("accepts any open-file rook move and any kingside luft pawn push", () => {
    expect(testMove("open-file", 0, "Re1")).toBe(true);
    expect(testMove("open-file", 0, "Rb1")).toBe(false);
    expect(testMove("king-luft", 0, "g3")).toBe(true);
    expect(testMove("king-luft", 0, "h4")).toBe(true);
  });

  it("keeps tactical lessons strict", () => {
    expect(testMove("skewer", 0, "a4")).toBe(false);
    expect(testMove("fork", 0, "Kf1")).toBe(false);
  });
});
