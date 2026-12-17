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

export function ReviewCard({
  review,
  showSourceLink = true,
}: {
  review: TourTestimonial;
  /** Set false for decorative slides so no focusable link is hidden from AT. */
  showSourceLink?: boolean;
}) {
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
      <blockquote
        className={`mt-3 mb-3 line-clamp-7 max-h-[calc(7*1.15rem)] min-h-0 overflow-hidden ${sans} text-xs leading-[1.15rem] text-forest`}
      >
        “{review.quote}”
      </blockquote>
      <footer className="mt-auto shrink-0 border-t border-border pt-3">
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
            {review.sourceUrl && showSourceLink ? (
              <span className="sr-only"> · Read original review</span>
            ) : null}
          </span>
        </div>
      </footer>
    </article>
  );

  if (!review.sourceUrl || !showSourceLink) return card;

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
