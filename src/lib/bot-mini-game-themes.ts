// Canonical positions always give the trainee White. Draw themes deliberately
// put the trainee on the defending side; they are not wins with different labels.
export const ADDITIONAL_MINI_GAMES = [
  {
    id: "drawn-king-pawn",
    category: "pawn",
    target: "draw",
    name: { en: "Drawn King and Pawn", id: "Remis Raja dan Pion" },
    goal: {
      en: "Hold the promotion corner against the rook pawn. Keep your king close and aim for a draw.",
      id: "Pertahankan sudut promosi melawan pion benteng. Jaga raja tetap dekat dan pertahankan remis.",
    },
    positions: [
      "8/8/8/8/8/p1k5/8/K7 w - - 0 1",
      "8/8/8/8/8/5k1p/8/7K w - - 0 1",
      "8/8/8/8/p1k5/8/8/K7 w - - 0 1",
      "8/8/8/8/5k1p/8/8/7K w - - 0 1",
      "8/8/8/p7/2k5/8/8/K7 w - - 0 1",
    ],
  },
  {
    id: "intermediate-pawn-draws",
    category: "pawn",
    target: "draw",
    name: { en: "Intermediate Draws", id: "Remis Tingkat Menengah" },
    goal: {
      en: "Stay in front of the pawn. Use opposition to stop the king from escorting it to promotion.",
      id: "Tetap di depan pion. Gunakan oposisi untuk mencegah raja lawan mengawal promosi.",
    },
    positions: [
      "8/8/8/8/4k3/4p3/8/4K3 w - - 0 1",
      "8/8/8/8/3k4/3p4/8/3K4 w - - 0 1",
      "8/8/8/8/5k2/5p2/8/5K2 w - - 0 1",
      "8/8/8/8/2k5/2p5/8/2K5 w - - 0 1",
      "8/8/8/8/6k1/6p1/8/6K1 w - - 0 1",
    ],
  },
  {
    id: "advanced-pawn-wins",
    category: "pawn",
    target: "win",
    name: { en: "Advanced Wins", id: "Kemenangan Tingkat Lanjut" },
    goal: {
      en: "Create an outside passed pawn and use the diversion to activate your king. Convert the advantage.",
      id: "Ciptakan pion bebas jauh untuk mengalihkan raja lawan. Aktifkan raja dan konversikan keunggulan.",
    },
    positions: [
      "8/6k1/P5p1/8/4K1P1/8/8/8 w - - 0 1",
      "8/1k6/1p5P/8/1P1K4/8/8/8 w - - 0 1",
      "8/5k2/1P3p2/8/3K1P2/8/8/8 w - - 0 1",
      "8/2k5/2p3P1/8/2P1K3/8/8/8 w - - 0 1",
      "8/5k2/P4p2/8/3K1P2/8/8/8 w - - 0 1",
    ],
  },
  {
    id: "advanced-pawn-draws",
    category: "pawn",
    target: "draw",
    name: { en: "Advanced Draws", id: "Remis Tingkat Lanjut" },
    goal: {
      en: "Keep the pawn blockade intact and prevent the opposing king from entering. Calculate king moves before changing the structure.",
      id: "Jaga blokade pion dan cegah raja lawan masuk. Hitung langkah raja sebelum mengubah struktur.",
    },
    positions: [
      "8/4k3/8/4p3/4P3/8/4K3/8 w - - 0 1",
      "8/3k4/8/3p4/3P4/8/3K4/8 w - - 0 1",
      "8/5k2/8/5p2/5P2/8/5K2/8 w - - 0 1",
      "8/4k3/8/3pp3/3PP3/8/4K3/8 w - - 0 1",
      "8/3k4/8/2pp4/2PP4/8/3K4/8 w - - 0 1",
    ],
  },
  {
    id: "knight-vs-bishop",
    category: "minor",
    target: "play",
    name: { en: "Knight vs Bishop", id: "Kuda Melawan Gajah" },
    goal: {
      en: "Find stable knight squares and keep pawns off the enemy bishop's diagonals. Play out the minor-piece ending.",
      id: "Cari petak aman bagi kuda dan hindarkan pion dari diagonal gajah lawan. Mainkan akhir permainan buah ringan ini.",
    },
    positions: [
      "6k1/5p1p/6b1/8/3N4/4K1P1/7P/8 w - - 0 1",
      "1k6/pp6/2b5/8/4N3/1P2K3/P7/8 w - - 0 1",
      "5k2/4b1pp/8/8/2N5/3K1P2/6P1/8 w - - 0 1",
      "2k5/pp6/5b2/8/3N4/2P2K2/1P6/8 w - - 0 1",
      "6k1/4p2p/1b6/8/4N3/3K4/5P1P/8 w - - 0 1",
    ],
  },
  {
    id: "knight-vs-pawns",
    category: "minor",
    target: "play",
    name: { en: "Knight vs Pawns", id: "Kuda Melawan Pion" },
    goal: {
      en: "Block the passed pawns with your knight and bring your king closer. Prevent promotion before seeking counterplay.",
      id: "Blokir pion bebas dengan kuda dan dekatkan raja. Cegah promosi sebelum mencari peluang balasan.",
    },
    positions: [
      "6k1/8/8/3p4/4p3/2N5/4K3/8 w - - 0 1",
      "1k6/8/8/4p3/3p4/5N2/3K4/8 w - - 0 1",
      "7k/8/8/5p2/6p1/4N3/5K2/8 w - - 0 1",
      "k7/8/8/2p5/1p6/3N4/2K5/8 w - - 0 1",
      "5k2/8/8/2p5/4p3/2N5/4K3/8 w - - 0 1",
    ],
  },
  {
    id: "bishop-vs-pawns",
    category: "minor",
    target: "play",
    name: { en: "Bishop vs Pawns", id: "Gajah Melawan Pion" },
    goal: {
      en: "Use long diagonals to stop passed pawns. Coordinate your king and bishop before committing to a capture.",
      id: "Gunakan diagonal panjang untuk menghentikan pion bebas. Koordinasikan raja dan gajah sebelum mengambil pion.",
    },
    positions: [
      "6k1/8/8/3p4/5p2/8/3K4/2B5 w - - 0 1",
      "1k6/8/8/4p3/2p5/8/4K3/5B2 w - - 0 1",
      "7k/8/8/4p3/6p1/8/4K3/3B4 w - - 0 1",
      "k7/8/8/3p4/1p6/8/3K4/4B3 w - - 0 1",
      "5k2/8/8/2p5/5p2/8/3K4/1B6 w - - 0 1",
    ],
  },
  {
    id: "drawn-rook-endings",
    category: "rook",
    target: "draw",
    name: { en: "Drawn Rook Endings", id: "Akhir Permainan Benteng Remis" },
    goal: {
      en: "Use the Philidor defense: keep the rook on the third rank, then switch to checks from behind when the pawn advances.",
      id: "Gunakan pertahanan Philidor: jaga benteng di baris ketiga, lalu beralih ke skak dari belakang saat pion maju.",
    },
    positions: [
      "r7/8/8/4k3/4p3/7R/8/4K3 w - - 0 1",
      "7r/8/8/3k4/3p4/R7/8/3K4 w - - 0 1",
      "r7/8/8/5k2/5p2/7R/8/5K2 w - - 0 1",
      "7r/8/8/2k5/2p5/R7/8/2K5 w - - 0 1",
      "7r/8/8/6k1/6p1/R7/8/6K1 w - - 0 1",
    ],
  },
  {
    id: "basic-queen-endings",
    category: "queen",
    target: "win",
    name: { en: "Basic Queen Endings", id: "Akhir Permainan Ratu Dasar" },
    goal: {
      en: "Use checks to gain tempi against an unprotected pawn. Bring your king closer and avoid stalemate.",
      id: "Gunakan skak untuk memperoleh tempo melawan pion lemah. Dekatkan raja dan hindari pat.",
    },
    positions: [
      "6k1/7p/8/8/3K4/8/1Q6/8 w - - 0 1",
      "1k6/p7/8/8/4K3/8/6Q1/8 w - - 0 1",
      "5k2/6p1/8/8/2K5/8/4Q3/8 w - - 0 1",
      "2k5/1p6/8/8/5K2/8/3Q4/8 w - - 0 1",
      "7k/5p2/8/8/3K4/8/1Q6/8 w - - 0 1",
    ],
  },
  {
    id: "defending-queen-endings",
    category: "queen",
    target: "draw",
    name: {
      en: "Defending Queen Endings",
      id: "Bertahan pada Akhir Permainan Ratu",
    },
    goal: {
      en: "Defend the advanced rook pawn against the queen. Keep the king near the promotion corner and exploit stalemate threats.",
      id: "Pertahankan pion benteng lanjut melawan ratu. Jaga raja dekat sudut promosi dan manfaatkan ancaman pat.",
    },
    positions: [
      "K7/P7/8/8/5q2/8/7k/8 w - - 0 1",
      "7K/7P/8/8/2q5/8/k7/8 w - - 0 1",
      "1K6/P7/8/8/8/5q2/8/7k w - - 0 1",
      "6K1/7P/8/8/8/2q5/8/k7 w - - 0 1",
      "K7/P7/7k/8/8/6q1/8/8 w - - 0 1",
    ],
  },
  {
    id: "rook-vs-two-minors",
    category: "imbalances",
    target: "play",
    name: {
      en: "Rook vs Two Minor Pieces",
      id: "Benteng Melawan Dua Buah Ringan",
    },
    goal: {
      en: "Keep your rook active against the bishop and knight. Target loose pawns while avoiding forks and coordinated attacks.",
      id: "Aktifkan benteng melawan gajah dan kuda. Serang pion lemah sambil menghindari garpu dan serangan terkoordinasi.",
    },
    positions: [
      "6k1/5p1p/4bn2/8/3K4/5PP1/7P/1R6 w - - 0 1",
      "1k6/pp6/2nb4/8/4K3/1PP5/P7/6R1 w - - 0 1",
      "5k2/6pp/3bn3/8/2K5/4PP2/6P1/1R6 w - - 0 1",
      "2k5/pp6/3nb3/8/5K2/2PP4/1P6/6R1 w - - 0 1",
      "6k1/4p2p/3nb3/8/3K4/5PP1/7P/1R6 w - - 0 1",
    ],
  },
  {
    id: "basic-imbalances",
    category: "imbalances",
    target: "play",
    name: { en: "Basic Imbalances", id: "Ketimpangan Material Dasar" },
    goal: {
      en: "Use the rook's range against a knight and pawn. Activate your king and avoid knight forks.",
      id: "Manfaatkan jangkauan benteng melawan kuda dan pion. Aktifkan raja dan hindari garpu kuda.",
    },
    positions: [
      "6k1/7p/5n2/8/3K4/8/6P1/1R6 w - - 0 1",
      "1k6/p7/2n5/8/4K3/8/1P6/6R1 w - - 0 1",
      "5k2/6p1/3n4/8/1K6/8/5P2/1R6 w - - 0 1",
      "2k5/1p6/4n3/8/6K1/8/2P5/6R1 w - - 0 1",
      "7k/5p2/4n3/8/2K5/8/6P1/1R6 w - - 0 1",
    ],
  },
  {
    id: "advanced-imbalances",
    category: "imbalances",
    target: "play",
    name: {
      en: "Advanced Imbalances",
      id: "Ketimpangan Material Tingkat Lanjut",
    },
    goal: {
      en: "Coordinate queen and knight against two rooks and bishop. Balance king safety, passed pawns and tactical threats.",
      id: "Koordinasikan ratu dan kuda melawan dua benteng dan gajah. Seimbangkan keamanan raja, pion bebas, dan ancaman taktis.",
    },
    positions: [
      "r4rk1/5p1p/4b1p1/8/3N4/5PP1/3Q3P/6K1 w - - 0 1",
      "1kr4r/pp1b4/2p5/8/4N3/1PP5/P3Q3/1K6 w - - 0 1",
      "3r1rk1/5ppp/2b5/8/2N5/5PP1/3Q3P/6K1 w - - 0 1",
      "2kr3r/ppp5/5b2/8/5N2/1PP5/P3Q3/1K6 w - - 0 1",
      "r3r1k1/4p1pp/3b4/8/2N5/5PPP/3Q4/6K1 w - - 0 1",
    ],
  },
] as const;
