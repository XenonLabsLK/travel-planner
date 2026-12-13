import { ReviewStack } from "@/components/tours/detail/ReviewStack";
import type { ReviewRatingData } from "@/sanity/queries/tours";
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

function ReviewPlatformLogo({ source }: { source: "Google" | "Tripadvisor" }) {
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
    <svg className="size-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#34E0A1" />
      <path
        fill="#233128"
        d="M12 7.4c-2.3 0-4.36.74-5.95 1.96L4.6 8.3l.72 1.83A4.1 4.1 0 0 0 4.3 12.8a4.1 4.1 0 0 0 4.1 4.1c1.48 0 2.77-.78 3.49-1.95l.11.18.11-.18a4.1 4.1 0 0 0 3.49 1.95 4.1 4.1 0 0 0 4.1-4.1c0-1.02-.38-1.95-1.02-2.67L19.4 8.3l-1.45 1.06A9.85 9.85 0 0 0 12 7.4zm-3.6 8.1a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4zm7.2 0a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4zm-7.2-4.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm7.2 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"
      />
    </svg>
  );
}

function ReviewCard({ review }: { review: TourTestimonial }) {
  const card = (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-white p-4 shadow-[0_8px_24px_rgba(35,49,40,0.05)] transition-shadow group-hover:shadow-[0_12px_30px_rgba(35,49,40,0.12)]">
      <div className="flex items-center justify-between gap-3">
        <span
          className={`${sans} text-base leading-none text-amber`}
          role="img"
          aria-label={`${review.stars} out of 5 stars`}
        >
          {"★".repeat(review.stars)}
          <span className="sr-only"> out of 5 stars</span>
        </span>
        {review.platformVerified ? (
          <span
            className={`${sans} rounded-full bg-[#eaf4ec] px-2.5 py-1 text-[10px] font-medium text-forest`}
          >
            {review.source} Verified
          </span>
        ) : null}
      </div>
      <blockquote className={`mt-3 flex-1 ${sans} text-xs leading-[1.15rem] text-forest`}>
        “{review.quote}”
      </blockquote>
      <footer className="mt-3 border-t border-border pt-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`grid size-7 shrink-0 place-items-center rounded-full border border-border bg-background ${sans} text-[11px] font-semibold text-forest`}
          >
            {reviewerInitials(review.reviewerName)}
          </span>
          <div className="min-w-0">
            <p className={`${sans} truncate text-[11px] font-semibold text-forest`}>
              {review.reviewerName}
            </p>
            {review.experienceDate || review.reviewDate ? (
              <p className={`${sans} mt-0.5 text-[9px] text-forest/60`}>
                {review.experienceDate
                  ? `Visited ${dateFormatter.format(
                      new Date(`${review.experienceDate}T00:00:00`),
                    )}`
                  : `Reviewed ${dateFormatter.format(
                      new Date(`${review.reviewDate}T00:00:00`),
                    )}`}
              </p>
            ) : null}
          </div>
          <span className={`ml-auto shrink-0 ${sans} text-[9px] font-medium text-amber`}>
            {review.source}
            {review.sourceUrl ? <span className="sr-only"> · Read original review</span> : null}
          </span>
        </div>
      </footer>
    </article>
  );

  if (!review.sourceUrl) return card;

  return (
    <a
      href={review.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${review.stars} star review by ${review.reviewerName} on ${review.source}. Opens original review in a new tab.`}
      className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
    >
      {card}
    </a>
  );
}

function RatingBadge({
  source,
  rating,
}: {
  source: "Google" | "Tripadvisor";
  rating: ReviewRatingData;
}) {
  return (
    <a
      href={rating.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${rating.value.toFixed(1)} out of 5 on ${source}, based on ${rating.count} reviews as of ${rating.asOf}. Opens ${source}.`}
      className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-2.5 shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
    >
      <ReviewPlatformLogo source={source} />
      <span>
        <span className="flex items-center gap-2">
          <span className={`${sans} text-sm font-bold text-forest`}>
            {rating.value.toFixed(1)}
          </span>
          <span className="text-amber" aria-hidden="true">
            ★★★★★
          </span>
        </span>
        <span className={`block ${sans} text-[11px] text-forest/60`}>
          {source} · {rating.count.toLocaleString()} reviews
        </span>
      </span>
    </a>
  );
}

function MobileRatingCard({
  source,
  rating,
}: {
  source: "Google" | "Tripadvisor";
  rating: ReviewRatingData;
}) {
  return (
    <a
      href={rating.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${rating.value.toFixed(1)} out of 5 on ${source}, based on ${rating.count} reviews as of ${rating.asOf}. Opens ${source}.`}
      className="group relative w-[148px] max-w-[calc((100%-0.625rem)/2)] min-w-0 flex-none overflow-hidden rounded-2xl border border-[#E9E3D6] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
    >
      <div className="relative flex items-center gap-1.5 bg-white/95 px-2 py-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-background ring-1 ring-[#E9E3D6]">
          <ReviewPlatformLogo source={source} />
        </span>
        <span className="min-w-0">
          <span className="flex items-baseline gap-1.5">
            <span className={`${sans} text-base leading-none font-bold text-forest`}>
              {rating.value.toFixed(1)}
            </span>
            <span
              aria-hidden="true"
              className="text-[9px] tracking-[0.05em] text-amber"
            >
              ★★★★★
            </span>
          </span>
          <span className={`mt-0.5 block truncate ${sans} text-[8px] leading-tight text-forest/60`}>
            {source} · {rating.count.toLocaleString()} reviews
          </span>
        </span>
      </div>
    </a>
  );
}

export function TourReviews({
  google,
  tripadvisor,
  isOverall = false,
  testimonials = [],
}: {
  google?: ReviewRatingData;
  tripadvisor?: ReviewRatingData;
  isOverall?: boolean;
  testimonials?: TourTestimonial[];
}) {
  if (!google && !tripadvisor && testimonials.length === 0) return null;

  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-auto w-full max-w-[1180px] px-5 sm:px-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="reviews-heading" className="font-serif text-3xl font-semibold text-forest">
            Traveler Reflections
          </h2>
          {google || tripadvisor ? (
            <p className={`mt-1 ${sans} text-sm text-forest/65`}>
              {isOverall
                ? "Overall ratings for Praneeth Tours."
                : "Verified ratings for this tour."}
            </p>
          ) : null}
        </div>
        <div className="hidden flex-wrap gap-3 sm:flex">
          {google ? <RatingBadge source="Google" rating={google} /> : null}
          {tripadvisor ? <RatingBadge source="Tripadvisor" rating={tripadvisor} /> : null}
        </div>
      </div>

      {google || tripadvisor ? (
        <div className="mt-7 flex items-stretch justify-center gap-2.5 sm:hidden">
          {google ? (
            <MobileRatingCard source="Google" rating={google} />
          ) : null}
          {tripadvisor ? (
            <MobileRatingCard source="Tripadvisor" rating={tripadvisor} />
          ) : null}
        </div>
      ) : null}

      {testimonials.length > 0 ? (
        <>
          <ReviewStack reviews={testimonials} className="mt-8" />
          <div className="mt-8 hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((review) => (
              <ReviewCard key={review._key} review={review} />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
