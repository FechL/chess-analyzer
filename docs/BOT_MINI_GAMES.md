# Play a Bot: endgame mini games

Researched November 21, 2026.

## Sources and scope

- [Chess.com: How do I practice Endgames?](https://support.chess.com/en/articles/8708978-how-do-i-practice-endgames) describes themes/subthemes, including checkmates, pawn, minor-piece and rook endings. Their Learn, Practice and timed five-position Challenge are separate experiences.
- [Chess.com: Endgames feature announcement](https://www.chess.com/news/view/chesscom-releases-new-endgames-feature) lists all six requested categories and describes practicing positions against the computer.
- [Lichess Practice](https://lichess.org/practice) groups basic piece checkmates, bishop-and-knight mate, key squares, opposition and rook endings.
- [Chess.com: Lucena Position](https://www.chess.com/terms/lucena-position-chess) explains escorting a seventh-rank pawn by building a rook bridge.
- [Chess.com: Bishop and Knight Checkmate](https://www.chess.com/terms/bishop-knight-checkmate) explains driving the king to the corner matching the bishop's square color.
- [Chess.com: Philidor Position](https://www.chess.com/terms/philidor-position-chess) explains defending with a third-rank rook, followed by checks from behind.
- [Chess.com: Opposition](https://www.chess.com/terms/opposition-chess) explains king opposition in pawn endings.
- [Lichess tablebase API](https://github.com/lichess-org/lila-tablebase#http-api) provides exact outcomes for positions with up to seven pieces.

This implementation adds mini games to the existing Play a Bot experience, above Play As. It uses original local setups rather than Chess.com's paid challenge collection. There are **145 distinct starting positions across 29 themes**, five positions per theme. The normal Full Game remains the default.

| Category | Themes | Positions |
| --- | ---: | ---: |
| Checkmates | 6 | 30 |
| Pawn | 6 | 30 |
| Minor Piece | 5 | 25 |
| Rook | 3 | 15 |
| Queen | 4 | 20 |
| Imbalances | 5 | 25 |

## Behavior

- The trainee is White in each canonical FEN. Playing Black reflects ranks and swaps colors, including the side to move; Random chooses the trainee's color at Start Game.
- Bot difficulty, assistance mode, time control, hints, undo, move times and review use the existing bot rules. Difficulty still affects the defender's mistakes; this is not a tablebase-perfect defender.
- Promotion or winning a piece does not end the exercise: continue under normal chess rules until checkmate, a draw, resignation or timeout. In particular, material-imbalance and queen-ending practice is not presented as a guaranteed forced win.
- Every Start Game or restart chooses another random position within the selected theme, excluding the immediately previous position. Returning to the menu preserves the theme. Reloading or resuming a game preserves its existing position and moves; it does not reroll. PGN retains SetUp/FEN so export, undo and Review Game work from the actual initial position.
- Exercise names support English and Indonesian. The New Position button, manual position selector and instructional paragraphs are hidden as requested; goals remain in the catalog for curation.
- Drawn and Defending themes give the trainee the defending side. A draw counts as the intended theoretical outcome; the normal game-over dialog still reports the actual chess result. The bot's chosen difficulty can make mistakes, so a theoretically drawn position may become winning during play.
- Play remains local with no remote API dependency or per-call fee. The tablebase is used by the explicit development audit only.

## Verification

Automated tests check all 145 positions for both colors: legal moves available, two kings, neither king initially in check, material preserved after reflection, no immediate mate, FEN/PGN export round-trips, undo to the initial position, session restore and random restarts. The two bishops occupy opposite-colored squares in all five two-bishop mate positions. Full-game sessions retain standard initial-position behavior.

- All **120 positions containing at most seven pieces** have saved Lichess tablebase outcomes in `mini-game-tablebase-audit.json`. Every Win/Draw label matches the outcome for the trainee. Offline tests require an exact FEN match to the audit, so changed positions must be checked again.
- Reproduce the audit with `node scripts/audit-mini-games.mjs`; it fetches only missing or changed FENs. Add `--refresh` to recheck every tablebase position. Network access is unnecessary during play or normal tests.
- The remaining **25 practical positions** were checked with Stockfish 19 Lite, one thread, 32 MiB hash, one second per position. Results are saved in `mini-game-engine-audit.json`. They are not labelled forced wins or draws; short engine searches are sanity checks rather than tablebase proofs.
