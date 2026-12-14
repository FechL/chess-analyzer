import { useLayoutEffect, useRef } from "react";

/** Fit the board around the actual header, controls, and footer height. */
export function useDesktopBoardSize(layoutKey = "") {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    const viewport = page?.closest<HTMLElement>(".dashboard-main-scroll");
    const board = page?.querySelector<HTMLElement>(".chessboard-wrap");
    const section = page?.querySelector<HTMLElement>(".board-section");
    if (!page || !viewport || !board || !section) return;

    const desktop = window.matchMedia("(min-width: 1281px)");
    let frame = 0;
    const measure = () => {
      if (!desktop.matches) {
        page.style.removeProperty("--desktop-board-column");
        return;
      }
      const boardRect = board.getBoundingClientRect();
      // The evaluation bar adds width beside the board, but no extra height.
      const evaluationWidth = section.getBoundingClientRect().width - boardRect.width;
      const pageStyle = getComputedStyle(page);
      const pagePaddingY =
        (parseFloat(pageStyle.paddingTop) || 0) +
        (parseFloat(pageStyle.paddingBottom) || 0);
      const header = page.querySelector<HTMLElement>(".board-page-header");
      const headerHeight = header
        ? header.getBoundingClientRect().height +
          (parseFloat(getComputedStyle(header).marginBottom) || 0)
        : 0;
      const controlsHeight = Math.max(
        0,
        section.getBoundingClientRect().height - boardRect.height,
      );
      const grid = page.querySelector<HTMLElement>(".analysis-grid");
      const gridRowGap = grid ? parseFloat(getComputedStyle(grid).rowGap) || 0 : 0;
      const isBot = !!grid?.classList.contains("bot-workspace");
      const under = page.querySelector<HTMLElement>(".board-under");
      const exp = page.querySelector<HTMLElement>(
        ".analysis-export-actions, .bot-export-actions",
      );
      const footerHeight = Math.max(
        under ? under.getBoundingClientRect().height : 0,
        exp ? exp.getBoundingClientRect().height : 0,
      );
      const footerGap = footerHeight > 0 ? gridRowGap + (isBot ? 4 : 0) : 0;
      const headerGap = isBot && header ? gridRowGap : 0;
      const surroundingHeight =
        pagePaddingY +
        headerHeight +
        headerGap +
        controlsHeight +
        footerGap +
        footerHeight;
      const available = viewport.clientHeight - surroundingHeight - 2;
      const column = Math.max(200, Math.floor(available + evaluationWidth));
      const value = `${column}px`;
      if (page.style.getPropertyValue("--desktop-board-column") !== value)
        page.style.setProperty("--desktop-board-column", value);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(page);
    observer.observe(viewport);
    observer.observe(board);
    desktop.addEventListener("change", schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      desktop.removeEventListener("change", schedule);
      page.style.removeProperty("--desktop-board-column");
    };
  }, [layoutKey]);

  return pageRef;
}
