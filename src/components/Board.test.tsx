import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DEFAULT_POSITION } from "chess.js";
import { AppearanceContext } from "../lib/preferences";
import Board from "./Board";
import SettingsBoardPreview from "./SettingsBoardPreview";

const appearance = { notationStyle: "letters", pieceTheme: "classic", colorMode: "system" } as const;

describe("Board coordinates preference", () => {
  it("preserves coordinates when an existing account has no explicit preference", () => {
    const html = renderToStaticMarkup(<AppearanceContext.Provider value={appearance}><Board fen={DEFAULT_POSITION} disabled /></AppearanceContext.Provider>);
    expect(html.match(/class="coordinate /g)).toHaveLength(16);
  });
  it.each([false, true])("hides all coordinates with flipped=%s, including the settings preview", flipped => {
    const html = renderToStaticMarkup(<AppearanceContext.Provider value={{ ...appearance, showCoordinates: false }}><Board fen={DEFAULT_POSITION} flipped={flipped} disabled /><SettingsBoardPreview boardTheme="sage" pieceTheme="classic" /></AppearanceContext.Provider>);
    expect(html).not.toContain('class="coordinate ');
    expect(html).toContain("chessboard");
  });
});

describe("Board arrow color preference", () => {
  it("applies the selected engine arrow color to the actual board overlay", () => {
    const html = renderToStaticMarkup(<AppearanceContext.Provider value={{ ...appearance, engineArrowColor: "#4596e8" }}><Board fen={DEFAULT_POSITION} arrow="e2e4" disabled /></AppearanceContext.Provider>);
    expect(html).toContain('class="board-arrow" style="color:#4596e8"');
  });
  it("preserves the original engine color for accounts without the new preference", () => {
    const html = renderToStaticMarkup(<AppearanceContext.Provider value={appearance}><Board fen={DEFAULT_POSITION} arrow="e2e4" disabled /></AppearanceContext.Provider>);
    expect(html).toContain('class="board-arrow" style="color:#d5a047"');
  });
});

describe("Board checkmate and draw outcome badges", () => {
  it("shows winner and checkmate badges on kings on checkmate positions", () => {
    // Fool's mate: White is checkmated on e1, Black wins on e8
    const checkmateFen = "rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3";
    const html = renderToStaticMarkup(<AppearanceContext.Provider value={appearance}><Board fen={checkmateFen} disabled /></AppearanceContext.Provider>);
    expect(html).toContain('aria-label="Checkmate"');
    expect(html).toContain('aria-label="Win"');
  });

  it("shows draw badges on both kings on draw positions", () => {
    // Stalemate: Black king on a8, White king on c7, White queen on b6
    const stalemateFen = "k7/2K5/1Q6/8/8/8/8/8 b - - 0 1";
    const html = renderToStaticMarkup(<AppearanceContext.Provider value={appearance}><Board fen={stalemateFen} disabled /></AppearanceContext.Provider>);
    expect(html.match(/aria-label="Draw"/g)).toHaveLength(2);
  });

  it("omits outcome badges in compact or editMode boards", () => {
    const checkmateFen = "rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3";
    const compactHtml = renderToStaticMarkup(<AppearanceContext.Provider value={appearance}><Board fen={checkmateFen} compact disabled /></AppearanceContext.Provider>);
    const editHtml = renderToStaticMarkup(<AppearanceContext.Provider value={appearance}><Board fen={checkmateFen} editMode /></AppearanceContext.Provider>);
    expect(compactHtml).not.toContain('aria-label="Checkmate"');
    expect(editHtml).not.toContain('aria-label="Checkmate"');
  });
});
