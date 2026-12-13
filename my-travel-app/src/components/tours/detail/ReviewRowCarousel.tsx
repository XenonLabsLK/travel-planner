"use client";

import { useEffect, useState } from "react";
import { ReviewCard } from "@/components/tours/detail/ReviewCard";
import type { TourTestimonial } from "@/sanity/queries/tourDetail";

const AUTO_ADVANCE_MS = 10_000;

/**
 * Tablet-only review row: the active card sits in the middle, with the previous
 * and next reviews peeking in from the edges at half width, fading out. Swapping
 * is circular; if the visitor does nothing it advances every 10 seconds.
 * Keeps the existing review card frames — only the arrangement matches the home
 * page tour section.
 */
export function ReviewRowCarousel({
  reviews,
  className = "",
}: {
  reviews: TourTestimonial[];
  className?: string;
}) {
  const total = reviews.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (total <= 1 || paused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, total]);

  if (total === 0) return null;

  const active = reviews[activeIndex % total];
  const prev = reviews[(activeIndex - 1 + total) % total];
  const next = reviews[(activeIndex + 1) % total];

  const goPrev = () => setActiveIndex((current) => (current - 1 + total) % total);
  const goNext = () => setActiveIndex((current) => (current + 1) % total);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Traveler reviews"
      className={`hidden md:block lg:hidden ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative overflow-hidden">
        {total > 1 ? (
          <>
            {/* Previous review, half off the left edge. */}
            <div className="group absolute top-0 left-0 z-10 h-full w-1/2 -translate-x-[52%]">
              <div
                aria-hidden="true"
                className="pointer-events-none h-full overflow-hidden rounded-2xl opacity-55 transition-opacity duration-300 group-hover:opacity-80"
              >
                <ReviewCard review={prev} showSourceLink={false} />
              </div>
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Show previous review by ${prev.reviewerName}`}
                className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              />
            </div>

            {/* Next review, half off the right edge. */}
            <div className="group absolute top-0 right-0 z-10 h-full w-1/2 translate-x-[52%]">
              <div
                aria-hidden="true"
                className="pointer-events-none h-full overflow-hidden rounded-2xl opacity-55 transition-opacity duration-300 group-hover:opacity-80"
              >
                <ReviewCard review={next} showSourceLink={false} />
              </div>
              <button
                type="button"
                onClick={goNext}
                aria-label={`Show next review by ${next.reviewerName}`}
                className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              />
            </div>
          </>
        ) : null}

        {/* Active review, centred and fully visible. */}
        <div className="relative z-30 mx-auto h-[260px] w-[48%]">
          <ReviewCard review={active} />
        </div>

        {/* Fade the peeking cards into the edges. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[22%] bg-gradient-to-r from-background via-background/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[22%] bg-gradient-to-l from-background via-background/80 to-transparent"
        />
      </div>

      {total > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-2">
          {reviews.map((review, index) => (
            <button
              key={review._key}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View review by ${review.reviewerName}`}
              aria-current={index === activeIndex}
              className={`h-2 rounded-full transition-all ${
                index === activeIndex ? "w-6 bg-amber" : "w-2 bg-forest/25"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
