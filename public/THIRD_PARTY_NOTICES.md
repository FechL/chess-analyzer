# Copyright & Third-Party Notices

## Kuda Chess Studio

Copyright (C) 2026 FechL  
Repository: https://github.com/FechL/chess-analyzer  
License: GNU General Public License v3.0 (see `LICENSE` in the repository root or `/LICENSE.txt` on the web app).

### Non-Affiliation Disclaimer

Kuda Chess Studio is an independent, non-commercial chess analysis and study application. It is **not affiliated with, endorsed by, or officially connected to Chess.com or Lichess**. Public games and puzzle data are accessed through their respective public APIs in accordance with their terms of service.

---

## ObsidianUI Dashboard Shell

Source: https://www.obsidianui.dev/r/dashboard-shell.json  
Repository: https://github.com/Atharvsinh-codez/ObsidianUI  
The component source and stylesheet are vendored in `src/components/block`, with the original license below.

MIT License

Copyright (c) 2026 ObsidianUI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## Stockfish.js and Stockfish

Stockfish.js lite single-threaded is distributed under **GNU GPL v3**.  
Source and build instructions: https://github.com/nmrugg/stockfish.js  
Upstream engine: https://github.com/official-stockfish/Stockfish  
The precise installed release is pinned in `package-lock.json`; its `COPYING` license is copied to `public/engine/COPYING.txt` (served at `/engine/COPYING.txt`).  
Engine assets are copied without modification by `scripts/prepare-engine.mjs`.

---

## Chess Piece SVGs

- **Classic (Cburnett)** by Colin M. L. Burnett — **GNU GPL v2 or later**  
  Source: https://github.com/lichess-org/lila/tree/master/public/piece/cburnett
- **Merida** by Armando Hernandez Marroquin — **GNU GPL v2 or later**  
  License: `public/pieces/merida/LICENSE`
- **Celtic** by Maurizio Monge — **MIT License**  
  License: `public/pieces/celtic/LICENSE`

Credits, upstream licensing notes, and license copies are included in `public/pieces/ATTRIBUTION.md`, `public/pieces/LICHESS-COPYING.md`, and each theme directory.

---

## Lichess Puzzles & Opening Database

- **Lichess Puzzles:** Puzzle data is fetched on demand from the official Lichess puzzle API.  
  Database: https://database.lichess.org/#puzzles  
  License: **Creative Commons CC0 1.0 Universal (Public Domain Dedication)**.
- **Opening Variation Data:** `src/data/opening-lines.json` is derived from https://github.com/lichess-org/chess-openings (`a.tsv` through `e.tsv`), retrieved on 2026-10-25.  
  License: **CC0 1.0 Universal** (`docs/licenses/lichess-openings-CC0.txt`).  
  The exact source revision and input hashes are recorded in `src/data/opening-line-sources.json`. Training branches are quality-screened with Stockfish 19 Full; engine continuations are identified separately from source opening moves. See `docs/OPENING_AUDIT.md` for methodology, references for all twelve openings, and reproduction instructions.

Opening explanations and exercise text in this app are newly written in Indonesian and English. The Morphy Opera Game (Paris, 1858) is used as a historical public-domain example.

---

## Third-Party APIs

- **Chess.com Published-Data API (PubAPI):** Used on demand when a user imports their public games from Chess.com. All Chess.com trademarks belong to Chess.com.
- **Lichess API:** Used on demand when a user imports public games or loads puzzles from Lichess.

---

## Core Open-Source Dependencies

This project uses open-source packages listed in `package.json` and `package-lock.json`, including:

- **React & React DOM** (MIT)
- **chess.js** (BSD-2-Clause)
- **Tailwind CSS** (MIT)
- **Radix UI Primitives** (MIT)
- **Motion** (MIT)
- **Lucide Icons** (ISC)
- **Geist Mono Font (`@fontsource-variable/geist-mono`)** (OFL-1.1 / MIT)
- **node-postgres (`pg`)** (MIT, used only in full-stack backend mode)
