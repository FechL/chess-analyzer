import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RecentGameRow from "./RecentGameRow";
import { parseGame } from "../lib/chess";

const item = { id: "match", game: parseGame("1. e4 e5 *"), date: 0, speed: "blitz" };

describe("recent game actions", () => {
  it("uses separate desktop actions and reports progress next to the result", () => {
    const html = renderToStaticMarkup(<RecentGameRow item={item} username="alice" dateLabel="Nov 21" onOpen={() => {}} onAnalyzeBackground={() => {}} desktopActions job={{ status: "running", completed: 1, total: 2, reviews: [] }} />);
    expect(html).not.toContain('role="button"');
    expect(html).toContain("Open");
    expect(html).toContain("Cancel");
    expect(html).toContain("1/2");
    expect(html.indexOf('class="home-recent-analysis"')).toBeLessThan(html.indexOf('class="home-recent-score"'));
  });
  it("keeps mobile rows accessible as a single open action", () => {
    const html = renderToStaticMarkup(<RecentGameRow item={item} username="alice" dateLabel="Nov 21" onOpen={() => {}} />);
    expect(html).toContain('role="button" tabindex="0"');
    expect(html).not.toContain('class="home-recent-analysis-links"');
  });
  it("replaces a previous accuracy with progress during reanalysis", () => {
    const html = renderToStaticMarkup(<RecentGameRow item={item} username="alice" dateLabel="Nov 21" onOpen={() => {}} desktopActions accuracy={{ white: "95.0", black: "87.5" }} job={{ status: "running", completed: 1, total: 2, reviews: [] }} />);
    expect(html).toContain("1/2");
    expect(html).not.toContain("95.0%");
    expect(html).not.toContain("87.5%");
    expect(html).toContain("Cancel");
  });
  it.each(["complete", "cancelled"] as const)("shows accuracy and Analyze again after %s", status => {
    const html = renderToStaticMarkup(<RecentGameRow item={item} username="alice" dateLabel="Nov 21" onOpen={() => {}} desktopActions accuracy={{ white: "95.0", black: "87.5" }} job={{ status, completed: 2, total: 2, reviews: [] }} />);
    expect(html).toContain("95.0%");
    expect(html).toContain("87.5%");
    expect(html).not.toContain('class="home-recent-analysis-progress"');
    expect(html).toContain("Analyze");
    expect(html).not.toContain("Cancel");
  });
});
