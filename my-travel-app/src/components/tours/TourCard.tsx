import Image from "next/image";
import Link from "next/link";
import { toursPageCopy } from "@/data/toursPage";
import type { TourCardData, TourReviewRatingData } from "@/sanity/queries/tours";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";

type TourCardProps = {
  tour: TourCardData;
  /** Overall business review counts (single source: Customer Reviews in Sanity). */
  overallCounts?: Partial<Record<"Google" | "Tripadvisor", number>>;
};

export function TourCard({ tour, overallCounts }: TourCardProps) {
  const reviewRatings = [
    { source: "Google", rating: tour.googleReviewRating },
    { source: "Tripadvisor", rating: tour.tripadvisorReviewRating },
  ].filter(
    (
      entry,
    ): entry is {
      source: "Google" | "Tripadvisor";
      rating: TourReviewRatingData;
    } => Boolean(entry.rating),
  );
  const displayedRatings =
    reviewRatings.length > 0
      ? reviewRatings
      : tour.rating
        ? [{ source: tour.rating.source, rating: tour.rating }]
        : [];
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#E6E3DC] bg-white shadow-[0_1px_2px_rgba(35,49,40,0.06)]">
      <div className="relative aspect-[1.62] shrink-0 overflow-hidden">
        <SanityImageFrame
          image={tour.featuredImage}
          width={900}
          height={556}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="absolute inset-0"
        />

        <span className="absolute bottom-4 left-4 rounded-full bg-forest/90 px-4 py-2 font-[family-name:var(--font-dm-sans)] text-xs font-medium text-background">
          {tour.duration}
        </span>

        {displayedRatings.length > 0 ? (
          <div className="absolute right-4 top-4 flex flex-wrap justify-end gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            {displayedRatings.map(({ source, rating }) => (
              <a
                key={source}
                href={rating.sourceUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${rating.value.toFixed(2)} rating from ${source}${overallCounts?.[source] ? `, ${overallCounts[source].toLocaleString()} reviews overall` : ""} as of ${rating.asOf}; view source reviews`}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/95 px-3 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <span className="text-amber" aria-hidden="true">
                  ★
                </span>
                {rating.value.toFixed(2)}
                {overallCounts?.[source] ? (
                  <span className="text-[11px] font-medium text-forest/60">
                    ({overallCounts[source].toLocaleString()})
                  </span>
                ) : null}
                <Image
                  src={
                    source === "Google"
                      ? "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                      : "https://cdn.simpleicons.org/tripadvisor/34E0A1"
                  }
                  alt={`${source} logo`}
                  width={source === "Google" ? 42 : 16}
                  height={16}
                  unoptimized
                />
              </a>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="line-clamp-2 min-h-[2.44em] font-serif text-[23px] leading-[1.22] font-semibold text-forest">
          {tour.title}
        </h3>
        <p className="mt-3 line-clamp-3 min-h-[72px] font-[family-name:var(--font-dm-sans)] text-sm leading-6 text-forest/70">
          {tour.summary}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#EAE7E1] pt-5">
          <div className="flex min-h-[2.875rem] min-w-0 flex-col justify-end gap-1.5 font-[family-name:var(--font-dm-sans)] text-[11.5px] leading-5 text-forest/70">
            <p className="flex min-w-0 items-center gap-2">
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-amber"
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
              <span className="min-w-0 truncate" title={tour.locationLabel}>
                {tour.locationLabel}
              </span>
            </p>
            {tour.distinguishingDetail ? (
              <p className="flex min-w-0 items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-amber"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="9" r="6" />
                  <path d="m8.5 14-1 7 4.5-2.5 4.5 2.5-1-7M9.5 9l1.7 1.7L14.5 7.5" />
                </svg>
                <span
                  className="min-w-0 truncate"
                  title={tour.distinguishingDetail}
                >
                  {tour.distinguishingDetail}
                </span>
              </p>
            ) : null}
          </div>
          <Link
            href={`/tours/${tour.slug}`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-amber px-6 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            {toursPageCopy.cardAction}
          </Link>
        </div>
      </div>
    </article>
  );
}
