"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toursPageCopy } from "@/data/toursPage";
import type { TourCardData, TourReviewRatingData } from "@/sanity/queries/tours";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";

export type TourCardVariant = "overlay" | "panel" | "poster";

type TourCardProps = {
  tour: TourCardData;
  variant?: TourCardVariant;
};

type DisplayedRating = {
  source: "Google" | "Tripadvisor";
  rating: TourReviewRatingData;
};

function RatingPills({ ratings }: { ratings: DisplayedRating[] }) {
  if (ratings.length === 0) return null;
  return (
    <div className="absolute left-4 top-4 right-16 z-10 card-hover-only flex flex-col items-start gap-1 opacity-0 transition-opacity duration-300 group-focus-within/card:opacity-100 group-hover/card:opacity-100">
      {ratings.map(({ source, rating }) => (
        <a
          key={source}
          href={rating.sourceUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${rating.value.toFixed(2)} rating from ${source} as of ${rating.asOf}; view source reviews`}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-white/95 px-3 font-[family-name:var(--font-dm-sans)] text-xs font-semibold text-forest shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <span className="text-amber" aria-hidden="true">
            ★
          </span>
          {rating.value.toFixed(2)}
          <Image
            src={
              source === "Google"
                ? "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                : "https://cdn.simpleicons.org/tripadvisor/34E0A1"
            }
            alt={`${source} logo`}
            width={source === "Google" ? 42 : 16}
            height={16}
            unoptimized={source === "Tripadvisor"}
          />
        </a>
      ))}
    </div>
  );
}

function ArrowBadge() {
  return (
    <span
      aria-hidden="true"
      className="card-hover-only absolute right-5 top-5 flex h-10 w-10 scale-75 items-center justify-center rounded-full border border-amber/40 bg-black/10 text-amber opacity-0 transition-all duration-500 group-focus-within/card:scale-100 group-focus-within/card:opacity-100 group-hover/card:scale-100 group-hover/card:opacity-100"
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </svg>
    </span>
  );
}

function SummaryReveal({ summary }: { summary: string }) {
  return (
    <div className="card-reveal mt-2 grid grid-rows-[0fr] transition-all duration-700 ease-out group-hover/card:grid-rows-[1fr]">
      <p className="line-clamp-2 overflow-hidden font-[family-name:var(--font-dm-sans)] text-sm leading-[1.6] text-white/80">
        {summary}
      </p>
    </div>
  );
}

function ImageMeta({ tour }: { tour: TourCardData }) {
  return (
    <div className="mt-6 border-t border-white/15 pt-4 font-[family-name:var(--font-dm-sans)] text-[10px] tracking-[0.16em] text-white/60 uppercase transition-colors duration-500 group-hover/card:text-white">
      {/* Full location label on its own line, never truncated */}
      <p className="flex items-start gap-1.5 leading-[1.5]">
        <svg
          aria-hidden="true"
          className="mt-px h-3 w-3 shrink-0 text-amber"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        <span className="min-w-0 break-words">{tour.locationLabel}</span>
      </p>

      <div className="mt-2 flex items-center justify-between gap-4">
        <span>{tour.duration}</span>
        <span className="transition-colors group-hover/card:text-amber">
          {toursPageCopy.cardAction} →
        </span>
      </div>
    </div>
  );
}

export function TourCard({ tour, variant = "overlay" }: TourCardProps) {
  // On touch screens the first tap previews the hover state instead of
  // navigating; a second tap (or tapping elsewhere) continues as usual.
  const [touchActive, setTouchActive] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!touchActive) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!cardRef.current?.contains(event.target as Node)) {
        setTouchActive(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [touchActive]);

  const handlePreviewTap = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      window.matchMedia("(hover: none)").matches &&
      !touchActive
    ) {
      event.preventDefault();
      setTouchActive(true);
    }
  };

  const reviewRatings: DisplayedRating[] = [
    { source: "Google" as const, rating: tour.googleReviewRating },
    { source: "Tripadvisor" as const, rating: tour.tripadvisorReviewRating },
  ].filter((entry): entry is DisplayedRating => Boolean(entry.rating));
  const displayedRatings: DisplayedRating[] =
    reviewRatings.length > 0
      ? reviewRatings
      : tour.rating
        ? [{ source: tour.rating.source, rating: tour.rating }]
        : [];

  const titleLink = (className: string) => (
    <Link
      href={`/tours/${tour.slug}`}
      onClick={handlePreviewTap}
      className={`after:absolute after:inset-0 after:z-[1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber ${className}`}
    >
      {tour.title}
    </Link>
  );

  return (
    <article
      ref={cardRef}
      className={`group/card relative flex h-full flex-col overflow-hidden rounded-[24px] shadow-[0_18px_32px_-16px_rgba(35,49,40,0.18)] transition-[box-shadow,transform] duration-500 hover:shadow-[0_24px_40px_-18px_rgba(35,49,40,0.28)] active:scale-[0.995] sm:rounded-[30px] ${
        touchActive ? "is-touch-active" : ""
      }`}
    >
      {variant === "panel" ? (
        /* Split panel: image on top, editorial info on a cream strip */
        <div className="flex flex-1 flex-col overflow-hidden rounded-[inherit] bg-background">
          <div className="relative min-h-[240px] flex-1 overflow-hidden bg-forest">
            <SanityImageFrame
              image={tour.featuredImage}
              width={900}
              height={580}
              sizes="(max-width: 767px) 100vw, 60vw"
              className="absolute inset-0 transition-transform duration-700 ease-out group-hover/card:scale-110"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />
            <RatingPills ratings={displayedRatings} />
            <ArrowBadge />
          </div>

          <div className="flex flex-col p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3 font-[family-name:var(--font-dm-sans)] text-[10px] tracking-[0.16em] text-forest/50 uppercase">
              <span className="min-w-0 break-words leading-[1.5]">
                {tour.locationLabel}
              </span>
              <span className="shrink-0">{tour.duration}</span>
            </div>

            <h3 className="mt-2 font-serif text-2xl font-normal leading-tight tracking-tight text-forest md:text-[22px] lg:text-[27px]">
              {titleLink("transition-colors hover:text-amber")}
            </h3>

            <p className="mt-2 line-clamp-2 font-[family-name:var(--font-dm-sans)] text-sm leading-[1.6] text-forest/65">
              {tour.summary}
            </p>

            <span className="mt-4 inline-flex items-center gap-2 border-b border-amber/70 pb-0.5 self-start font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.12em] text-forest uppercase">
              {toursPageCopy.cardAction}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/card:translate-x-1"
              >
                →
              </span>
            </span>
          </div>
        </div>
      ) : (
        <div className="relative flex flex-1 flex-col overflow-hidden rounded-[inherit] bg-forest">
          <div className="relative min-h-[380px] flex-1 overflow-hidden sm:min-h-[420px]">
            <SanityImageFrame
              image={tour.featuredImage}
              width={900}
              height={580}
              sizes="(max-width: 767px) 100vw, 66vw"
              className="absolute inset-0 transition-transform duration-700 ease-out group-hover/card:scale-110"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />

            <RatingPills ratings={displayedRatings} />
            <ArrowBadge />

            {variant === "poster" ? (
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                {/* Horizontal location label, full text visible */}
                <p className="mb-2 flex items-start gap-1.5 font-[family-name:var(--font-dm-sans)] text-[10px] tracking-[0.16em] text-white/70 uppercase">
                  <svg
                    aria-hidden="true"
                    className="mt-px h-3 w-3 shrink-0 text-amber"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span className="break-words">{tour.locationLabel}</span>
                </p>

                <h3 className="font-serif text-2xl font-normal leading-tight tracking-tight md:text-[22px] lg:text-3xl">
                  {titleLink("")}
                </h3>
                <SummaryReveal summary={tour.summary} />
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-4 font-[family-name:var(--font-dm-sans)] text-[10px] tracking-[0.16em] text-white/60 uppercase transition-colors duration-500 group-hover/card:text-white">
                  {tour.distinguishingDetail ? (
                    <span className="truncate">{tour.distinguishingDetail}</span>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <span className="flex shrink-0 items-center gap-2">
                    <span>{tour.duration}</span>
                    <span aria-hidden="true" className="h-3 w-px bg-white/25" />
                    <span className="transition-colors group-hover/card:text-amber">
                      {toursPageCopy.cardAction} →
                    </span>
                  </span>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white md:p-8">
                <h3 className="font-serif text-2xl font-normal leading-tight tracking-tight md:text-[22px] lg:text-3xl">
                  {titleLink("")}
                </h3>
                <SummaryReveal summary={tour.summary} />
                <ImageMeta tour={tour} />
                {tour.distinguishingDetail ? (
                  <p className="mt-2 line-clamp-1 font-[family-name:var(--font-dm-sans)] text-[11px] text-white/45">
                    {tour.distinguishingDetail}
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
