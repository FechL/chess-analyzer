import { AppearanceContext } from "../lib/preferences";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { Settings } from "../App";
import { LESSONS } from "../data/content";
import { AcademyPage, AcademyStudy } from "./Learn";

const settings = { boardTheme: "sage", enableShortcuts: false } as Settings;

describe("Academy lesson workspace", () => {
  it("renders an independent lesson page with multiple variations, opponent-first start, and guided first variation", () => {
    const initialHtml = renderToStaticMarkup(
      <AcademyStudy
        lesson={LESSONS[0]}
        settings={settings}
        onBack={() => {}}
        onOpenLesson={() => {}}
        onAnalyze={() => {}}
      />,
    );
    expect(initialHtml).toContain("academy-study-page");
    expect(initialHtml).toContain("board-section");
    expect(initialHtml).toContain("board-controls");
    expect(initialHtml).toContain("academy-study-sidebar");
    expect(initialHtml).toContain("academy-study-footer");
    expect(initialHtml).toContain("academy-variation-bar");
    expect(initialHtml).toContain("Variation 1 of 3");
    expect(initialHtml).not.toContain("academy-variation-pills");
    expect(initialHtml).not.toContain("No assistance arrow");
    expect(initialHtml).not.toContain("With assistance arrow");
    expect(initialHtml).toContain('class="academy-theory-details" hidden=""');
    expect(initialHtml).toContain("Prev Lesson");
    expect(initialHtml.indexOf("Prev Lesson")).toBeLessThan(
      initialHtml.indexOf("Repeat Lesson"),
    );
    expect(initialHtml).toContain("Next Variation");
    expect(initialHtml).toContain("Opponent&#x27;s turn");
    // Before the opponent's automatic setup move runs, no premature learner arrow is shown.
    expect(initialHtml).not.toContain('class="board-arrow"');

    // After the opponent's first move (step 1), Variation 1 shows the assistance arrow.
    const guidedHtml = renderToStaticMarkup(
      <AcademyStudy
        lesson={LESSONS[0]}
        settings={settings}
        initialVariationIndex={0}
        initialStep={1}
        onBack={() => {}}
        onOpenLesson={() => {}}
        onAnalyze={() => {}}
      />,
    );
    expect(guidedHtml).toContain('aria-label="Back to Academy"');
    expect(guidedHtml).toContain('role="tabpanel"');
    expect(guidedHtml).not.toContain('role="dialog"');
    expect(guidedHtml).not.toContain("<kbd");
    expect(guidedHtml).toContain('id="academy-menu-tab"');
    expect(guidedHtml.indexOf("study-theory")).toBeLessThan(
      guidedHtml.indexOf("academy-step-coach"),
    );
    expect(guidedHtml).toContain('class="board-arrow"');
    expect(guidedHtml).toMatch(/Ideas to take away\./i);
    expect(guidedHtml).toContain("Repeat Lesson");

    // Subsequent variations (Variation 2 & 3) do NOT show the assistance arrow.
    const unassistedV2 = renderToStaticMarkup(
      <AcademyStudy
        lesson={LESSONS[0]}
        settings={settings}
        initialVariationIndex={1}
        initialStep={1}
        onBack={() => {}}
        onOpenLesson={() => {}}
        onAnalyze={() => {}}
      />,
    );
    const unassistedV3 = renderToStaticMarkup(
      <AcademyStudy
        lesson={LESSONS[0]}
        settings={settings}
        initialVariationIndex={2}
        initialStep={1}
        onBack={() => {}}
        onOpenLesson={() => {}}
        onAnalyze={() => {}}
      />,
    );
    expect(unassistedV2).not.toContain('class="board-arrow"');
    expect(unassistedV2).toContain("Variation 2 of 3");
    expect(unassistedV2).toContain("Prev Variation");
    expect(unassistedV2.indexOf("Prev Variation")).toBeLessThan(
      unassistedV2.indexOf("Repeat Lesson"),
    );
    expect(unassistedV3).not.toContain('class="board-arrow"');
    expect(unassistedV3).toContain("Variation 3 of 3");
  });

  it("uses the selected piece notation and theme for the first variation's guided move", () => {
    const lesson = LESSONS.find((item) => /^N/.test(item.solution[0]))!;
    expect(lesson).toBeDefined();
    const html = renderToStaticMarkup(
      <AppearanceContext.Provider
        value={{
          notationStyle: "pieces",
          pieceTheme: "celtic",
          colorMode: "system",
        }}
      >
        <AcademyStudy
          lesson={lesson}
          settings={settings}
          initialStep={1}
          onBack={() => {}}
          onOpenLesson={() => {}}
          onAnalyze={() => {}}
        />
      </AppearanceContext.Provider>,
    );
    expect(html).toMatch(
      /class="notation-piece" src="\/pieces\/celtic\/[wb]N.svg"/,
    );
  });

  it("keeps every lesson accessible from the catalog without embedding a lesson dialog", () => {
    const html = renderToStaticMarkup(
      <AcademyPage settings={settings} onOpenLesson={() => {}} />,
    );
    expect(html.match(/class="lesson-card"/g)).toHaveLength(LESSONS.length);
    expect(html).not.toContain('role="dialog"');
    expect(html).not.toContain("chessboard-wrap");
    expect(html).not.toContain("academy-feature");
    expect(html).not.toContain("academy-references");
    expect(html).not.toContain('class="segmented wrap"');
  });
});
