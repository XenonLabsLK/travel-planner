"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { EASE } from "@/components/motion/primitives";
import type { TourReviewRatingData } from "@/sanity/queries/tours";
import type { TourTestimonial } from "@/sanity/queries/tourDetail";

const sans = "font-[family-name:var(--font-dm-sans)]";
const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
});

function reviewerInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function reviewDate(review: TourTestimonial) {
  if (review.experienceDate) {
    return `Visited ${dateFormatter.format(
      new Date(`${review.experienceDate}T00:00:00`),
    )}`;
  }
  if (review.reviewDate) {
    return `Reviewed ${dateFormatter.format(
      new Date(`${review.reviewDate}T00:00:00`),
    )}`;
  }
  return null;
}

function platformOf(source: string): "Google" | "Tripadvisor" {
  return source?.trim().toLowerCase() === "tripadvisor"
    ? "Tripadvisor"
    : "Google";
}

function ReviewPlatformLogo({
  source,
}: {
  source: "Google" | "Tripadvisor";
}) {
  if (source === "Google") {
    return (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
        />
      </svg>
    );
  }

  return (
    <svg className="size-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#34E0A1" />
      <path
        fill="#233128"
        d="M12 7.4c-2.3 0-4.36.74-5.95 1.96L4.6 8.3l.72 1.83A4.1 4.1 0 0 0 4.3 12.8a4.1 4.1 0 0 0 4.1 4.1c1.48 0 2.77-.78 3.49-1.95l.11.18.11-.18a4.1 4.1 0 0 0 3.49 1.95 4.1 4.1 0 0 0 4.1-4.1c0-1.02-.38-1.95-1.02-2.67L19.4 8.3l-1.45 1.06A9.85 9.85 0 0 0 12 7.4zm-3.6 8.1a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4zm7.2 0a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4zm-7.2-4.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm7.2 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"
      />
    </svg>
  );
}

function RatingMeta({
  source,
  rating,
}: {
  source: "Google" | "Tripadvisor";
  rating: TourReviewRatingData;
}) {
  return (
    <a
      href={rating.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${rating.value.toFixed(1)} out of 5 on ${source} as of ${rating.asOf}. Opens ${source} reviews.`}
      className="inline-flex items-center gap-2.5 rounded-full border border-border bg-white px-3.5 py-2 transition-colors hover:border-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
    >
      <ReviewPlatformLogo source={source} />
      <span className="flex items-baseline gap-1.5">
        <span className={`${sans} text-sm font-bold text-forest`}>
          {rating.value.toFixed(1)}
        </span>
        <span className="text-[10px] text-amber" aria-hidden="true">
          ★★★★★
        </span>
        <span className={`${sans} text-[11px] text-forest/55`}>{source}</span>
      </span>
    </a>
  );
}

function SourceMeta({ review }: { review: TourTestimonial }) {
  const date = reviewDate(review);
  return (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <ReviewPlatformLogo source={platformOf(review.source)} />
      {date ? (
        <span className={`${sans} text-[11px] text-forest/55`}>{date}</span>
      ) : null}
      {review.sourceUrl ? (
        <a
          href={review.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${sans} inline-flex items-center gap-1 text-[11px] font-medium text-amber underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
        >
          Read original
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </span>
  );
}

export function TourReviews({
  google,
  tripadvisor,
  isOverall = false,
  testimonials = [],
}: {
  google?: TourReviewRatingData;
  tripadvisor?: TourReviewRatingData;
  isOverall?: boolean;
  testimonials?: TourTestimonial[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [canDrag, setCanDrag] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setCanDrag(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Slide to the next reflection every 15 seconds unless paused.
  useEffect(() => {
    if (testimonials.length <= 1 || isPaused || isDragging || reduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 15000);
    return () => clearInterval(timer);
  }, [testimonials.length, isPaused, isDragging, reduceMotion, activeIndex]);

  if (!google && !tripadvisor && testimonials.length === 0) return null;

  const count = testimonials.length;
  const active = testimonials[activeIndex] ?? null;
  const step = (delta: number) => {
    if (count === 0) return;
    setActiveIndex((prev) => (prev + delta + count) % count);
  };

  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-auto w-full min-w-0 max-w-[1180px] overflow-x-clip px-5 sm:px-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="reviews-heading"
            className="font-serif text-3xl font-semibold text-forest"
          >
            Traveler Reflections
          </h2>
          {google || tripadvisor ? (
            <p className={`mt-1 ${sans} text-sm text-forest/65`}>
              {isOverall
                ? "Overall ratings for Travel with Praneeth."
                : "Verified ratings for this tour."}
            </p>
          ) : null}
        </div>

        {google || tripadvisor ? (
          <div className="flex flex-wrap items-center gap-2.5">
            {google ? <RatingMeta source="Google" rating={google} /> : null}
            {tripadvisor ? (
              <RatingMeta source="Tripadvisor" rating={tripadvisor} />
            ) : null}
          </div>
        ) : null}
      </div>

      {active ? (
        <div
          className="section-content-gap border-t border-border pt-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            if (!isDragging) setIsPaused(false);
          }}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          {/* Reserved height keeps the section stable while quotes swap */}
          <div className="min-h-[220px] sm:min-h-[280px]">
            <AnimatePresence mode="wait" initial={false}>
              <m.figure
                key={active._key}
                className={count > 1 && !reduceMotion && canDrag ? "cursor-grab select-none active:cursor-grabbing touch-pan-y" : undefined}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: EASE }}
                drag={reduceMotion || count <= 1 || !canDrag ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                dragMomentum={false}
                onDragStart={() => {
                  setIsDragging(true);
                  setIsPaused(true);
                }}
                onDragEnd={(_, info) => {
                  setIsDragging(false);
                  setIsPaused(false);
                  if (info.offset.x < -60) step(1);
                  else if (info.offset.x > 60) step(-1);
                }}
              >
                <blockquote className="line-clamp-5 max-w-[880px] font-serif text-[22px] leading-[1.4] text-forest sm:text-[30px] sm:leading-[1.35]">
                  “{active.quote}”
                </blockquote>

                <figcaption className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full border border-border bg-white ${sans} text-[11px] font-semibold text-forest`}
                  >
                    {reviewerInitials(active.reviewerName)}
                  </span>
                  <span className={`${sans} text-sm font-semibold text-forest`}>
                    {active.reviewerName}
                  </span>
                  <span
                    role="img"
                    aria-label={`${active.stars} out of 5 stars`}
                    className="text-sm leading-none tracking-[0.1em] text-amber"
                  >
                    {"★".repeat(active.stars)}
                  </span>
                  <SourceMeta review={active} />
                </figcaption>
              </m.figure>
            </AnimatePresence>
          </div>

          {count > 1 ? (
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-border/60 pt-4">
              <div className="flex items-center">
                {testimonials.map((review, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={review._key}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show review ${index + 1} of ${count}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group flex h-11 w-8 cursor-pointer items-center justify-center"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all ${
                          isActive
                            ? "w-6 bg-[#E8832A]"
                            : "w-2 bg-text/25 group-hover:bg-text/45"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous review"
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-border text-forest transition-colors hover:border-forest/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next review"
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-border text-forest transition-colors hover:border-forest/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
