import type { Chess, Move } from "chess.js";

function isPassedPawnMove(before: Chess, move: Move): boolean {
  if (move.piece !== "p") return false;
  const enemy = move.color === "w" ? "b" : "w";
  const fileIndex = move.from.charCodeAt(0) - 97;
  const rank = Number(move.from[1]);
  for (const row of before.board()) {
    for (const piece of row) {
      if (!piece || piece.color !== enemy || piece.type !== "p") continue;
      const enemyFile = piece.square.charCodeAt(0) - 97;
      const enemyRank = Number(piece.square[1]);
      if (Math.abs(enemyFile - fileIndex) > 1) continue;
      if (move.color === "w" && enemyRank > rank) return false;
      if (move.color === "b" && enemyRank < rank) return false;
    }
  }
  return true;
}

function isOpenFileSquare(before: Chess, file: string): boolean {
  for (const row of before.board()) {
    for (const piece of row) {
      if (piece && piece.type === "p" && piece.square[0] === file) return false;
    }
  }
  return true;
}

function isDoubleCheck(after: Chess): boolean {
  if (!after.isCheck()) return false;
  const defender = after.turn();
  const attacker = defender === "w" ? "b" : "w";
  const kingSquare = after.findPiece({ color: defender, type: "k" })[0];
  if (!kingSquare) return false;
  return after.attackers(kingSquare, attacker).length >= 2;
}

/**
 * Accepts any legal move that satisfies the pedagogical concept of a piece-movement
 * or rule-based Academy lesson, even if it is not the single engine-best move.
 */
export function isAcceptableAcademyMove(
  lessonId: string,
  before: Chess,
  move: Move,
  after: Chess,
): boolean {
  switch (lessonId) {
    case "pawn-first-step":
      return move.piece === "p" && !move.captured;
    case "pawn-capture":
      return move.piece === "p" && !!move.captured;
    case "bishop-diagonals":
      return move.piece === "b";
    case "knight-jumps":
      return move.piece === "n";
    case "rook-routes":
      return move.piece === "r";
    case "queen-routes":
      return move.piece === "q";
    case "king-steps":
      return move.piece === "k";
    case "escape-check":
      return before.isCheck() && move.piece === "k" && !move.captured;
    case "block-check":
      return before.isCheck() && move.piece !== "k" && !move.captured;
    case "capture-checker":
      return before.isCheck() && !!move.captured;
    case "open-file":
      return move.piece === "r" && isOpenFileSquare(before, move.to[0]);
    case "king-luft":
      return (
        move.piece === "p" &&
        !move.captured &&
        ["f", "g", "h"].includes(move.from[0])
      );
    case "promotion":
      return !!move.promotion;
    case "avoid-stalemate":
      return !!move.promotion && !after.isGameOver();
    case "double-check":
      return isDoubleCheck(after);
    case "active-king":
      return (
        move.piece === "k" &&
        ["c", "d", "e", "f"].includes(move.to[0]) &&
        ["3", "4", "5", "6"].includes(move.to[1])
      );
    case "passed-pawn":
      return isPassedPawnMove(before, move);
    default:
      return false;
  }
}
