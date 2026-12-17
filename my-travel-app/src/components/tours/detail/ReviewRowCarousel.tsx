"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ReviewCard } from "@/components/tours/detail/ReviewCard";
import { usePrefersReducedMotion } from "@/hooks/useSwipeStack";
import type { TourTestimonial } from "@/sanity/queries/tourDetail";

const AUTO_ADVANCE_MS = 15_000;
const GAP_PX = 16;
/** Portion of a neighbouring card peeking in from each edge, as a share of the viewport width. */
const PEEK_RATIO = 0.045;
/** Cards cloned at each end of the track for the seamless infinite loop. */
const CLONE_COUNT = 3;
/** Desktop shows 3 cards at once; tablet shows 2 (plus faded peeks). */
const DESKTOP_VISIBLE = 3;
const TABLET_VISIBLE = 2;

/**
 * Tablet + desktop review scroller: a hidden-scrollbar horizontal track with
 * 3 cards fully on screen on desktop (2 on tablet) and the previous/next
 * reviews peeking in from both edges, fading out into the page background.
 * Scrolling loops seamlessly in both directions using cloned edge cards, and
 * it auto-advances every 15 seconds (pausing on hover/focus). On mobile the
 * swipe stack (`ReviewStack`) takes over instead.
 */
export function ReviewRowCarousel({
  reviews,
  className = "",
}: {
  reviews: TourTestimonial[];
  className?: string;
}) {
  const total = reviews.length;
  const reduced = usePrefersReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [index, setIndex] = useState(CLONE_COUNT);
  const [paused, setPaused] = useState(false);
  const indexRef = useRef(CLONE_COUNT);
  const positionedRef = useRef(false);

  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const measure = () => setViewportWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleCount = viewportWidth >= 1024 ? DESKTOP_VISIBLE : TABLET_VISIBLE;
  const isCarousel = total > visibleCount;
  const cloneCount = Math.min(CLONE_COUNT, total);
  const extended =
    total > TABLET_VISIBLE
      ? [...reviews.slice(-cloneCount), ...reviews, ...reviews.slice(0, cloneCount)]
      : reviews;
  const realIndex =
    total > 0 ? (((index - CLONE_COUNT) % total) + total) % total : 0;

  const peek = viewportWidth * PEEK_RATIO;
  const slideWidth =
    viewportWidth > 0
      ? (viewportWidth - GAP_PX * (visibleCount - 1) - peek * 2) / visibleCount
      : 0;
  const step = slideWidth + GAP_PX;

  const setIndexBoth = (next: number) => {
    indexRef.current = next;
    setIndex(next);
  };

  // Place the first real card at the peek offset once measured (and on resize).
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el || step <= 0) return;
    if (!positionedRef.current) {
      el.scrollLeft = CLONE_COUNT * step;
      positionedRef.current = true;
    } else {
      el.scrollLeft = indexRef.current * step;
    }
  }, [step]);

  const scrollToIndex = (target: number, smooth: boolean) => {
    const el = scrollerRef.current;
    if (!el || step <= 0) return;
    el.scrollTo({
      left: target * step,
      behavior: smooth && !reduced ? "smooth" : "auto",
    });
    setIndexBoth(target);
  };

  const goTo = (realTarget: number) => {
    if (!isCarousel) return;
    scrollToIndex(realTarget + CLONE_COUNT, true);
  };

  useEffect(() => {
    if (!isCarousel || paused || reduced) return;
    const timer = window.setTimeout(() => {
      scrollToIndex(indexRef.current + 1, true);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, reduced, isCarousel]);

  // Keep the active index in sync with free scrolling, and wrap seamlessly
  // between the cloned edge cards and their real counterparts.
  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || step <= 0 || !isCarousel) return;
    positionedRef.current = true;
    let idx = Math.round(el.scrollLeft / step);
    if (idx >= CLONE_COUNT + total) {
      el.scrollLeft -= total * step;
      idx -= total;
    } else if (idx < CLONE_COUNT) {
      el.scrollLeft += total * step;
      idx += total;
    }
    if (idx !== indexRef.current) setIndexBoth(idx);
  };

  if (total === 0) return null;

  const slideClass = "h-[260px] shrink-0";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Traveler reviews"
      className={`hidden w-full min-w-0 max-w-full md:block ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative w-full min-w-0 max-w-full">
        {isCarousel ? (
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            className="w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              className="flex w-max gap-4"
              style={{ paddingInline: peek || undefined }}
            >
              {extended.map((review, i) => {
                const isClone = i < CLONE_COUNT || i >= CLONE_COUNT + total;
                return (
                  <div
                    key={`${review._key}-${i}`}
                    aria-hidden={isClone || undefined}
                    className={slideClass}
                    style={{ width: slideWidth || undefined }}
                  >
                    <ReviewCard review={review} showSourceLink={!isClone} />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div ref={scrollerRef} className="flex justify-center gap-4 py-1">
            {reviews.map((review) => (
              <div
                key={review._key}
                className={slideClass}
                style={{ width: slideWidth || undefined }}
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        )}

        {isCarousel ? (
          <>
            {/* Fade the peeking cards into the edges on both sides. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[9%] bg-gradient-to-r from-background via-background/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[9%] bg-gradient-to-l from-background via-background/70 to-transparent"
            />
          </>
        ) : null}
      </div>

      {isCarousel ? (
        <div className="mt-4 flex items-center justify-center gap-2">
          {reviews.map((review, i) => (
            <button
              key={review._key}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`View review by ${review.reviewerName}`}
              aria-current={i === realIndex}
              className={`h-2 rounded-full transition-all ${
                i === realIndex ? "w-6 bg-amber" : "w-2 bg-forest/25 hover:bg-forest/40"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
