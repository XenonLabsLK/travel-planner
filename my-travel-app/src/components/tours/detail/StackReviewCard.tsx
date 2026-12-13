import type { CSSProperties, HTMLAttributes } from "react";
import type { TourTestimonial } from "@/sanity/queries/tourDetail";

const sans = "font-[family-name:var(--font-dm-sans)]";
const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
});

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

type Props = {
  review: TourTestimonial;
  index: number;
  total: number;
  isFront: boolean;
  style: CSSProperties;
  /** Pointer handlers, only passed to the front card. */
  handlers?: HTMLAttributes<HTMLElement>;
};

export function StackReviewCard({ review, index, total, isFront, style, handlers }: Props) {
  return (
    <article
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      aria-hidden={!isFront}
      style={style}
      {...handlers}
      className={`absolute inset-x-0 top-0 flex h-fit min-h-[220px] max-h-[340px] touch-pan-y flex-col rounded-2xl border border-border bg-white p-4 shadow-[0_18px_40px_-14px_rgba(35,49,40,0.28)] will-change-transform select-none ${
        isFront ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
      }`}
    >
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
      <blockquote className={`mt-3 line-clamp-6 ${sans} text-xs leading-[1.15rem] text-forest`}>
        “{review.quote}”
      </blockquote>
      <footer className="mt-3 border-t border-border pt-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`grid size-7 shrink-0 place-items-center rounded-full border border-border bg-background ${sans} text-[11px] font-semibold text-forest`}
          >
            {initials(review.reviewerName)}
          </span>
          <div className="min-w-0 flex-1">
            <p className={`truncate ${sans} text-[11px] font-semibold text-forest`}>
              {review.reviewerName}
            </p>
            {review.experienceDate || review.reviewDate ? (
              <p className={`${sans} mt-0.5 text-[9px] text-forest/60`}>
                {review.experienceDate
                  ? `Visited ${dateFormatter.format(new Date(`${review.experienceDate}T00:00:00`))}`
                  : `Reviewed ${dateFormatter.format(new Date(`${review.reviewDate}T00:00:00`))}`}
              </p>
            ) : null}
          </div>
          {review.sourceUrl ? (
            <a
              href={review.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isFront ? 0 : -1}
              aria-label={`Read ${review.stars} star review by ${review.reviewerName} on ${review.source}. Opens original review in a new tab.`}
              className={`ml-auto shrink-0 ${sans} text-[9px] font-medium text-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
            >
              <span className="inline-flex items-center gap-1">
                {review.source}
                <svg
                  className="size-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M14 3h7v7m-1-6-9 9" />
                  <path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
                </svg>
              </span>
            </a>
          ) : (
            <span className={`ml-auto shrink-0 ${sans} text-[9px] font-medium text-amber`}>
              {review.source}
            </span>
          )}
        </div>
      </footer>
    </article>
  );
}
