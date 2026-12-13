"use client";

import type { CSSProperties } from "react";
import { StackReviewCard } from "@/components/tours/detail/StackReviewCard";
import {
  usePrefersReducedMotion,
  useSwipeStack,
  type SwipeDirection,
} from "@/hooks/useSwipeStack";
import type { TourTestimonial } from "@/sanity/queries/tourDetail";

const EXIT_MS = 200;
const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

/** Where cards sit behind the front one (depth 1, 2, then hidden). */
const BEHIND = [
  { transform: "translate(12px, 10px) rotate(3deg) scale(0.97)", zIndex: 20, opacity: 1 },
  { transform: "translate(-12px, 18px) rotate(-3deg) scale(0.94)", zIndex: 10, opacity: 1 },
  { transform: "translate(-12px, 18px) rotate(-3deg) scale(0.94)", zIndex: 0, opacity: 0 },
] as const;

function layerStyle(
  depth: number,
  drag: number,
  dragging: boolean,
  exitDir: SwipeDirection,
  reduced: boolean,
): CSSProperties {
  if (depth === 0) {
    const exiting = exitDir !== 0;
    return {
      zIndex: 30,
      transformOrigin: "50% 100%",
      transform: exiting
        ? `translateX(${exitDir * 115}%) rotate(${exitDir * 14}deg)`
        : `translateX(${drag}px) rotate(${drag * 0.05}deg)`,
      transition:
        reduced || dragging
          ? "none"
          : exiting
            ? `transform ${EXIT_MS}ms ease-in`
            : `transform 300ms ${EASE}`,
    };
  }

  const slot = BEHIND[Math.min(depth, 3) - 1];
  return {
    ...slot,
    transition: reduced ? "none" : `transform 300ms ${EASE}, opacity 300ms`,
  };
}

/**
 * Mobile-only review stack: swipe the front card sideways and it slides off and
 * drops to the back. From `md` up it renders nothing, so the normal grid takes over.
 */
export function ReviewStack({
  reviews,
  className = "",
}: {
  reviews: TourTestimonial[];
  className?: string;
}) {
  const total = reviews.length;
  const reduced = usePrefersReducedMotion();
  const { active, drag, dragging, exitDir, bind } = useSwipeStack(
    total,
    reduced ? 0 : EXIT_MS,
  );

  if (total === 0) return null;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Traveler reviews"
      className={`md:hidden ${className}`}
    >
      <div className="relative mx-auto h-[370px] w-full max-w-[340px]">
        {reviews.map((review, index) => {
          const depth = (index - active + total) % total;
          const isFront = depth === 0;
          return (
            <StackReviewCard
              key={review._key}
              review={review}
              index={depth}
              total={total}
              isFront={isFront}
              style={layerStyle(depth, drag, dragging, exitDir, reduced)}
              handlers={isFront ? bind : undefined}
            />
          );
        })}
      </div>
    </div>
  );
}
