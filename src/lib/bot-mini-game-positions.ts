// Additional hand-curated setups. Canonical trainee: White to move.
// Kept explicit so each position can be audited, rather than scattering pieces
// randomly and accidentally creating illegal or already lost exercises.
export const EXTRA_MINI_GAME_POSITIONS: Record<string, readonly string[]> = {
  "two-rooks-mate": [
    "8/6k1/8/8/2K5/8/1R6/5R2 w - - 0 1",
    "8/8/1k6/8/5K2/8/3R4/6R1 w - - 0 1",
    "8/3k4/8/8/6K1/8/R7/2R5 w - - 0 1",
    "8/8/5k2/8/2K5/8/4R3/1R6 w - - 0 1",
  ],
  "queen-mate": [
    "8/1k6/8/8/5K2/8/4Q3/8 w - - 0 1",
    "8/6k1/8/8/2K5/8/8/3Q4 w - - 0 1",
    "8/8/2k5/8/6K1/8/5Q2/8 w - - 0 1",
    "8/4k3/8/8/1K6/8/6Q1/8 w - - 0 1",
  ],
  "rook-mate": [
    "8/1k6/8/8/5K2/8/4R3/8 w - - 0 1",
    "8/6k1/8/8/2K5/8/8/3R4 w - - 0 1",
    "8/8/2k5/8/6K1/8/5R2/8 w - - 0 1",
    "8/4k3/8/8/1K6/8/6R1/8 w - - 0 1",
  ],
  "two-bishops-mate": [
    "8/1k6/8/8/5K2/8/2B5/4B3 w - - 0 1",
    "8/6k1/8/8/2K5/8/3B4/1B6 w - - 0 1",
    "8/8/5k2/8/8/2K5/4B3/2B5 w - - 0 1",
    "8/3k4/8/8/6K1/8/1B6/5B2 w - - 0 1",
  ],
  "bishop-knight-mate": [
    "k7/8/2K5/4NB2/8/8/8/8 w - - 0 1",
    "8/8/4k3/8/2K5/6B1/3N4/8 w - - 0 1",
    "8/6k1/8/8/3K4/1B6/4N3/8 w - - 0 1",
    "8/2k5/8/8/5K2/8/2B2N2/8 w - - 0 1",
  ],
  "queen-vs-rook": [
    "1kr5/8/8/8/8/4Q3/1K6/8 w - - 0 1",
    "6k1/4r3/8/8/2K5/8/3Q4/8 w - - 0 1",
    "2k5/6r1/8/8/5K2/8/4Q3/8 w - - 0 1",
    "7k/5r2/8/8/3K4/8/1Q6/8 w - - 0 1",
  ],
  "key-squares": [
    "2k5/8/3K4/3P4/8/8/8/8 w - - 0 1",
    "6k1/8/5K2/5P2/8/8/8/8 w - - 0 1",
    "1k6/8/2K5/2P5/8/8/8/8 w - - 0 1",
    "5k2/8/6K1/6P1/8/8/8/8 w - - 0 1",
  ],
  "pawn-race": [
    "8/6k1/1P6/7p/3K4/8/8/8 w - - 0 1",
    "8/7k/2P5/7p/4K3/8/8/8 w - - 0 1",
    "8/6k1/3P4/p7/4K3/8/8/8 w - - 0 1",
    "8/1k6/6P1/p7/3K4/8/8/8 w - - 0 1",
  ],
  "bishop-passer": [
    "7k/8/5P2/4K3/8/3B4/8/8 w - - 0 1",
    "k7/8/2P5/3K4/8/5B2/8/8 w - - 0 1",
    "7k/8/6P1/5K2/2B5/8/8/8 w - - 0 1",
    "5k2/8/3P4/2K5/8/8/5B2/8 w - - 0 1",
  ],
  "knight-passer": [
    "8/7k/5P2/4K3/2N5/8/8/8 w - - 0 1",
    "5k2/8/3P4/2K5/5N2/8/8/8 w - - 0 1",
    "5k2/8/6P1/5K2/3N4/8/8/8 w - - 0 1",
    "k7/8/1P6/2K5/3N4/8/8/8 w - - 0 1",
  ],
  lucena: [
    "2K5/2P1k3/8/8/8/3R4/r7/8 w - - 0 1",
    "3K4/3P1k2/8/8/4R3/8/8/1r6 w - - 0 1",
    "4K3/4P1k1/8/8/8/r7/5R2/8 w - - 0 1",
    "5K2/5P1k/8/8/1r6/8/8/6R1 w - - 0 1",
  ],
  "rook-passer": [
    "6k1/8/5p1p/8/3K4/8/8/1R6 w - - 0 1",
    "1k6/8/pp6/8/4K3/8/8/6R1 w - - 0 1",
    "5k2/8/3p2p1/8/2K5/8/8/1R6 w - - 0 1",
    "2k5/8/1p2p3/8/5K2/8/8/6R1 w - - 0 1",
  ],
  "queen-passer": [
    "6k1/q7/6P1/5K2/8/8/3Q4/8 w - - 0 1",
    "k7/6q1/2P5/3K4/8/8/5Q2/8 w - - 0 1",
    "5k2/8/3P3q/4K3/8/8/1Q6/8 w - - 0 1",
    "7k/6q1/4P3/5K2/8/2Q5/8/8 w - - 0 1",
  ],
  "queen-vs-pawn": [
    "8/8/8/1Q6/2K5/8/4p3/4k3 w - - 0 1",
    "8/8/1Q6/8/3K4/8/5p2/5k2 w - - 0 1",
    "8/8/8/7Q/8/5K2/1p6/1k6 w - - 0 1",
    "8/8/1Q6/8/7K/8/3p4/4k3 w - - 0 1",
  ],
  "rook-vs-bishop": [
    "1k6/pp6/2b5/8/5K2/1P6/P7/3R4 w - - 0 1",
    "7k/5p1p/4b3/8/3K4/6P1/7P/1R6 w - - 0 1",
    "2k5/pp6/3b4/8/4K3/1P6/2P5/6R1 w - - 0 1",
    "5k2/6pp/4b3/8/3K4/5P2/6P1/2R5 w - - 0 1",
  ],
  "queen-vs-two-rooks": [
    "r3r3/5ppk/7p/8/8/6P1/3Q1P1P/6K1 w - - 0 1",
    "1kr4r/ppp5/8/8/8/1P6/P1P5/1K2Q3 w - - 0 1",
    "3r1rk1/5p1p/6p1/8/8/5P2/6PP/2Q3K1 w - - 0 1",
    "2kr3r/ppp5/8/8/8/2P5/PP6/2K2Q2 w - - 0 1",
  ],
};
