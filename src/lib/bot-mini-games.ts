import { Chess } from "chess.js";
import type { Color, Square } from "chess.js";

type Text = { en: string; id: string };
export const MINI_GAME_CATEGORIES = [
  { id: "checkmates", en: "Checkmates", idLabel: "Skakmat" },
  { id: "pawn", en: "Pawn", idLabel: "Pion" },
  { id: "minor", en: "Minor Piece", idLabel: "Buah Ringan" },
  { id: "rook", en: "Rook", idLabel: "Benteng" },
  { id: "queen", en: "Queen", idLabel: "Ratu" },
  { id: "imbalances", en: "Imbalances", idLabel: "Ketimpangan Material" },
] as const;
export type MiniGameCategory = (typeof MINI_GAME_CATEGORIES)[number]["id"];
export type BotMiniGame = {
  id: string;
  category: MiniGameCategory;
  name: Text;
  goal: Text;
  fen: string;
};

// Original training setups, not copied Chess.com challenges. White is always
// the trainee in the canonical position; choosing Black mirrors ranks/colors.
export const BOT_MINI_GAMES: readonly BotMiniGame[] = [
  {
    id: "two-rooks-mate",
    category: "checkmates",
    name: { en: "Two Rooks Mate", id: "Skakmat Dua Benteng" },
    goal: {
      en: "Use alternating rook checks to push the king to the edge. Avoid stalemate.",
      id: "Gunakan skak benteng bergantian untuk menggiring raja ke tepi. Hindari pat.",
    },
    fen: "8/8/4k3/8/8/4K3/8/R6R w - - 0 1",
  },
  {
    id: "queen-mate",
    category: "checkmates",
    name: { en: "Queen Mate", id: "Skakmat Ratu" },
    goal: {
      en: "Restrict the king with your queen, then bring your king in to deliver mate.",
      id: "Batasi ruang raja dengan ratu, lalu dekatkan raja Anda untuk melakukan skakmat.",
    },
    fen: "8/8/4k3/8/8/4K3/8/3Q4 w - - 0 1",
  },
  {
    id: "rook-mate",
    category: "checkmates",
    name: { en: "Rook Mate", id: "Skakmat Benteng" },
    goal: {
      en: "Cut off the king with your rook. Use your king to shrink its space.",
      id: "Potong jalur raja dengan benteng. Gunakan raja Anda untuk mempersempit ruangnya.",
    },
    fen: "8/8/4k3/8/8/4K3/8/R7 w - - 0 1",
  },
  {
    id: "two-bishops-mate",
    category: "checkmates",
    name: { en: "Two Bishops Mate", id: "Skakmat Dua Gajah" },
    goal: {
      en: "Coordinate both bishops and your king to drive the opponent into a corner.",
      id: "Koordinasikan kedua gajah dan raja untuk menggiring lawan ke sudut.",
    },
    fen: "8/8/4k3/8/8/4K3/8/2B2B2 w - - 0 1",
  },
  {
    id: "bishop-knight-mate",
    category: "checkmates",
    name: { en: "Bishop and Knight Mate", id: "Skakmat Gajah dan Kuda" },
    goal: {
      en: "Drive the king to a corner matching your bishop's square color. Coordinate all three pieces.",
      id: "Giring raja ke sudut yang sewarna petak gajah Anda. Koordinasikan ketiga buah.",
    },
    fen: "7k/8/5K2/1B2N3/8/8/8/8 w - - 0 1",
  },
  {
    id: "queen-vs-rook",
    category: "checkmates",
    name: { en: "Queen vs Rook", id: "Ratu Melawan Benteng" },
    goal: {
      en: "Separate the rook from its king. Look for forks while avoiding stalemate.",
      id: "Pisahkan benteng dari rajanya. Cari serangan ganda sambil menghindari pat.",
    },
    fen: "5rk1/8/8/8/8/3Q4/6K1/8 w - - 0 1",
  },
  {
    id: "key-squares",
    category: "pawn",
    name: { en: "Key Squares and Opposition", id: "Petak Kunci dan Oposisi" },
    goal: {
      en: "Keep your king ahead of the pawn and use opposition to secure promotion. Play on to mate.",
      id: "Jaga raja di depan pion dan gunakan oposisi untuk mengamankan promosi. Lanjutkan hingga skakmat.",
    },
    fen: "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
  },
  {
    id: "pawn-race",
    category: "pawn",
    name: { en: "Pawn Race", id: "Balapan Pion" },
    goal: {
      en: "Count the tempi before pushing. Promote your passer and stop the enemy pawn.",
      id: "Hitung tempo sebelum mendorong pion. Promosikan pion bebas dan hentikan pion lawan.",
    },
    fen: "8/5k2/P7/8/2K4p/8/8/8 w - - 0 1",
  },
  {
    id: "bishop-passer",
    category: "minor",
    name: { en: "Bishop and Passed Pawn", id: "Gajah dan Pion Bebas" },
    goal: {
      en: "Use your bishop and king to escort the pawn. Protect its promotion square.",
      id: "Gunakan gajah dan raja untuk mengawal pion. Lindungi petak promosinya.",
    },
    fen: "5k2/8/4P3/3K4/8/2B5/8/8 w - - 0 1",
  },
  {
    id: "knight-passer",
    category: "minor",
    name: { en: "Knight and Passed Pawn", id: "Kuda dan Pion Bebas" },
    goal: {
      en: "Coordinate your knight and king to support promotion without losing the pawn.",
      id: "Koordinasikan kuda dan raja untuk mendukung promosi tanpa kehilangan pion.",
    },
    fen: "8/6k1/4P3/3K4/4N3/8/8/8 w - - 0 1",
  },
  {
    id: "lucena",
    category: "rook",
    name: { en: "Lucena: Build a Bridge", id: "Lucena: Bangun Jembatan" },
    goal: {
      en: "Free your king from the promotion square. Use your rook to shield it from checks.",
      id: "Bebaskan raja dari petak promosi. Gunakan benteng untuk melindunginya dari skak.",
    },
    fen: "1K6/1P1k4/8/8/8/8/4r3/2R5 w - - 0 1",
  },
  {
    id: "rook-passer",
    category: "rook",
    name: {
      en: "Rook Behind the Passed Pawn",
      id: "Benteng di Belakang Pion Bebas",
    },
    goal: {
      en: "Support your passed pawn from behind and activate your king before advancing.",
      id: "Dukung pion bebas dari belakang dan aktifkan raja sebelum memajukannya.",
    },
    fen: "6k1/8/8/P7/3K4/8/8/R7 w - - 0 1",
  },
  {
    id: "queen-passer",
    category: "queen",
    name: { en: "Queen and Passed Pawn", id: "Ratu dan Pion Bebas" },
    goal: {
      en: "Shelter your king from checks and coordinate the queen with your passed pawn.",
      id: "Lindungi raja dari skak dan koordinasikan ratu dengan pion bebas Anda.",
    },
    fen: "7k/8/3P4/3K4/8/8/6q1/2Q5 w - - 0 1",
  },
  {
    id: "queen-vs-pawn",
    category: "queen",
    name: { en: "Queen vs Advanced Pawn", id: "Ratu Melawan Pion Lanjut" },
    goal: {
      en: "Force the king in front of its pawn to gain time for your own king to approach.",
      id: "Paksa raja ke depan pionnya agar raja Anda mendapat waktu untuk mendekat.",
    },
    fen: "8/8/8/7Q/5K2/8/3p4/2k5 w - - 0 1",
  },
  {
    id: "rook-vs-bishop",
    category: "imbalances",
    name: {
      en: "Rook vs Bishop and Pawns",
      id: "Benteng Melawan Gajah dan Pion",
    },
    goal: {
      en: "Explore the material imbalance: activate your rook and target pawns while keeping your king safe.",
      id: "Pelajari ketimpangan material: aktifkan benteng dan serang pion sambil menjaga raja tetap aman.",
    },
    fen: "6k1/5p1p/6b1/8/3K4/6P1/7P/4R3 w - - 0 1",
  },
  {
    id: "queen-vs-two-rooks",
    category: "imbalances",
    name: { en: "Queen vs Two Rooks", id: "Ratu Melawan Dua Benteng" },
    goal: {
      en: "Look for queen forks and exposed pawns. Watch for coordinated rook threats and perpetual checks.",
      id: "Cari serangan ganda ratu dan pion yang lemah. Waspadai koordinasi benteng dan skak abadi.",
    },
    fen: "r4rk1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 1",
  },
];

export function findMiniGame(id: unknown) {
  return BOT_MINI_GAMES.find((game) => game.id === id);
}

export function miniGamePosition(id: string | null, human: Color): Chess {
  const game = findMiniGame(id);
  if (!game) return new Chess();
  const original = new Chess(game.fen);
  if (human === "w") return original;
  const mirrored = new Chess();
  mirrored.clear();
  for (const row of original.board()) {
    for (const piece of row) {
      if (!piece) continue;
      const square = (piece.square[0] +
        (9 - Number(piece.square[1]))) as Square;
      mirrored.put(
        { type: piece.type, color: piece.color === "w" ? "b" : "w" },
        square,
      );
    }
  }
  return new Chess(`${mirrored.fen().split(" ")[0]} b - - 0 1`);
}
