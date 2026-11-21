# Play a Bot: endgame mini games

Researched November 21, 2026.

## Sources and scope

- [Chess.com: How do I practice Endgames?](https://support.chess.com/en/articles/8708978-how-do-i-practice-endgames) describes themes/subthemes, including checkmates, pawn, minor-piece and rook endings. Their Learn, Practice and timed five-position Challenge are separate experiences.
- [Chess.com: Endgames feature announcement](https://www.chess.com/news/view/chesscom-releases-new-endgames-feature) lists all six requested categories and describes practicing positions against the computer.
- [Lichess Practice](https://lichess.org/practice) groups basic piece checkmates, bishop-and-knight mate, key squares, opposition and rook endings.
- [Chess.com: Lucena Position](https://www.chess.com/terms/lucena-position-chess) explains escorting a seventh-rank pawn by building a rook bridge.
- [Chess.com: Bishop and Knight Checkmate](https://www.chess.com/terms/bishop-knight-checkmate) explains driving the king to the corner matching the bishop's square color.

This implementation adds selectable starting positions to the existing Play a Bot experience, above Play As. It uses original local setups rather than Chess.com's paid challenge collection. There are 16 positions: six checkmate themes and two each for Pawn, Minor Piece, Rook, Queen and Imbalances. The normal Full Game remains the default.

## Behavior

- The trainee is White in each canonical FEN. Playing Black reflects ranks and swaps colors, including the side to move; Random chooses the trainee's color at Start Game.
- Bot difficulty, assistance mode, time control, hints, undo, move times and review use the existing bot rules. Difficulty still affects the defender's mistakes; this is not a tablebase-perfect defender.
- Promotion or winning a piece does not end the exercise: continue under normal chess rules until checkmate, a draw, resignation or timeout. In particular, material-imbalance and queen-ending practice is not presented as a guaranteed forced win.
- Restart uses the same initial setup. Returning to the menu preserves the choice. PGN retains SetUp/FEN so export, reload, undo and Review Game work from the actual initial position.
- Exercises have English and Indonesian names/objectives. There is no new remote API dependency or per-call fee.

## Verification

Automated tests check all positions for both colors: legal moves available, two kings, no attack on the non-moving king, material preserved after reflection, FEN/PGN export round-trips, undo to the initial position, session restore and restart. The two bishops occupy opposite-colored squares. Full-game sessions retain standard initial-position behavior.

All setups were also inspected with the bundled Stockfish 19 Lite (one thread, short searches). Two initially trivial queen setups were replaced; the final automated tests reject an immediate checkmate in any exercise. The final Queen vs Rook search returned +3.57 at depth 24, while Queen vs Two Rooks returned −0.12 at depth 22, consistent with a practical, roughly balanced imbalance exercise. Short engine searches are a sanity check, not tablebase proofs of the outcomes.
