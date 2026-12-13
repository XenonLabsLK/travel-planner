"use client";

import { useEffect, useRef } from "react";

/** Distance from the top of the viewport where cards pin (below the header). */
const STICKY_TOP = 96;
/** How many stacked cards are allowed to recede behind the active one. */
const MAX_DEPTH = 3;
/** Vertical lift per depth level (px). */
const LIFT = 8;
/** Scale reduction per depth level. */
const SCALE_STEP = 0.04;

/**
 * Scroll-driven "card pack" depth effect for the mobile tour grid.
 *
 * Cards pin under the header (via CSS `position: sticky`). As later cards
 * scroll over the active one, the cards behind ease up and shrink by a small
 * amount per level, giving a stacked-deck look. Runs only on phones
 * (< 640px) and only when the user has not requested reduced motion;
 * otherwise all transforms are cleared.
 *
 * `refreshKey` should change whenever the rendered card list changes
 * (filter / load-more) so the effect re-measures the new set of cards.
 */
export function useMobileCardStack(refreshKey: unknown) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof window === "undefined") return;

    const query = window.matchMedia(
      "(max-width: 639px) and (prefers-reduced-motion: no-preference)",
    );

    const getItems = () =>
      Array.from(list.querySelectorAll<HTMLElement>("[data-stack-item]"));
    const getInners = () =>
      Array.from(list.querySelectorAll<HTMLElement>("[data-stack-inner]"));

    const reset = () => {
      getInners().forEach((inner) => {
        inner.style.transform = "";
      });
    };

    let frame = 0;

    const update = () => {
      frame = 0;

      if (!query.matches) {
        reset();
        return;
      }

      const items = getItems();
      const inners = getInners();
      if (!items.length) return;

      // Read all layout positions first, then write transforms (avoids thrash).
      const tops = items.map((item) => item.getBoundingClientRect().top);

      items.forEach((_, index) => {
        const inner = inners[index];
        if (!inner) return;

        // Depth = how many later cards are already pinned past the sticky line.
        let depth = 0;
        for (
          let next = index + 1;
          next < tops.length && depth < MAX_DEPTH;
          next += 1
        ) {
          if (tops[next] <= STICKY_TOP + 2) depth += 1;
        }

        inner.style.transform =
          depth === 0
            ? ""
            : `translateY(${-depth * LIFT}px) scale(${1 - depth * SCALE_STEP})`;
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reset();
    };
  }, [refreshKey]);

  return listRef;
}
