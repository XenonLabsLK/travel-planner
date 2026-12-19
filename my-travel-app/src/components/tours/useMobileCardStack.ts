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
        if (inner.style.transform !== "") inner.style.transform = "";
      });
    };

    let frame = 0;
    let isVisible = false;
    let offsets: number[] = [];
    let active = false;

    // Measure document-space offsets only when layout changes (never per frame).
    const measure = () => {
      offsets = getItems().map(
        (item) => item.getBoundingClientRect().top + window.scrollY,
      );
    };

    const update = () => {
      frame = 0;
      if (!active || !isVisible) return;

      if (!offsets.length) measure();
      const inners = getInners();
      if (!offsets.length) return;

      const scrollY = window.scrollY;

      offsets.forEach((offset, index) => {
        const inner = inners[index];
        if (!inner) return;

        // Depth = how many later cards are already pinned past the sticky line.
        let depth = 0;
        for (
          let next = index + 1;
          next < offsets.length && depth < MAX_DEPTH;
          next += 1
        ) {
          if (offsets[next] - scrollY <= STICKY_TOP + 2) depth += 1;
        }

        const nextTransform =
          depth === 0
            ? ""
            : `translateY(${-depth * LIFT}px) scale(${1 - depth * SCALE_STEP})`;
        if (inner.style.transform !== nextTransform) {
          inner.style.transform = nextTransform;
        }
      });
    };

    const schedule = () => {
      if (!active || !isVisible || frame) return;
      frame = window.requestAnimationFrame(update);
    };

    let resizeObserver: ResizeObserver | null = null;
    let visibilityObserver: IntersectionObserver | null = null;

    const stop = () => {
      active = false;
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver?.disconnect();
      resizeObserver = null;
      visibilityObserver?.disconnect();
      visibilityObserver = null;
      reset();
    };

    const start = () => {
      if (active) return;
      active = true;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);

      // Re-measure cached offsets whenever the list's layout changes.
      resizeObserver = new ResizeObserver(() => {
        offsets = [];
        schedule();
      });
      resizeObserver.observe(list);

      // Only do the per-frame work while the list is on (or near) screen.
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? false;
          if (isVisible) schedule();
          else reset();
        },
        { rootMargin: "200px 0px" },
      );
      visibilityObserver.observe(list);
      schedule();
    };

    const handleQueryChange = () => {
      if (query.matches) start();
      else stop();
    };

    handleQueryChange();
    query.addEventListener("change", handleQueryChange);

    return () => {
      query.removeEventListener("change", handleQueryChange);
      stop();
    };
  }, [refreshKey]);

  return listRef;
}
