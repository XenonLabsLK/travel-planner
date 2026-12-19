"use client";

import type { CustomerReviewItem } from "@/sanity/queries/reviews";
import { Reveal } from "@/components/motion/primitives";

function PlatformIcon({ source }: { source: string }) {
  const isTripadvisor = source?.trim().toLowerCase() === "tripadvisor";

  if (isTripadvisor) {
    return (
      <span className="inline-flex items-center gap-1.5" aria-label="Tripadvisor">
        <svg viewBox="0 0 32 32" className="h-5 w-5 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="15" fill="#34E0A1" />
          <path d="M7.5 11.8C10 10.4 12.9 9.8 16 9.8s6 .6 8.5 2" stroke="#002B11" strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <circle cx="11.3" cy="16.5" r="4.2" fill="#FFFFFF" stroke="#002B11" strokeWidth="1.7" />
          <circle cx="20.7" cy="16.5" r="4.2" fill="#FFFFFF" stroke="#002B11" strokeWidth="1.7" />
          <circle cx="11.3" cy="16.5" r="1.7" fill="#002B11" />
          <circle cx="20.7" cy="16.5" r="1.7" fill="#002B11" />
          <path d="M16 18.8L13.9 22.3h4.2L16 18.8z" fill="#002B11" />
        </svg>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5" aria-label="Google">
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
        <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
      </svg>
    </span>
  );
}

function formatMonthYear(dateStr?: string | null) {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function AboutFeaturedReview({ review }: { review: CustomerReviewItem }) {
  const dateLabel = formatMonthYear(review.experienceDate ?? review.reviewDate);

  return (
    <section aria-label="Featured customer review" className="w-full pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1180px] px-6">
        <Reveal>
          <div className="border-b border-border/80 pb-10 sm:pb-14">
            <div className="mx-auto max-w-[920px] text-center">
              <p className="font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                From a guest
              </p>

              <div className="mt-6">
                <blockquote className="font-serif text-[22px] leading-[1.45] font-normal text-forest sm:text-[28px] lg:text-[34px]">
                  “{review.quote}”
                </blockquote>

                <div className="mt-5 flex min-h-[22px] flex-wrap items-center justify-between gap-x-4 gap-y-2 text-left text-[12px] text-text/65 sm:text-[13px]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <PlatformIcon source={review.source} />
                    <span className="font-sans">
                      {review.platformVerified ? "Verified " : ""}
                      {review.source} Review
                    </span>
                    {dateLabel ? (
                      <>
                        <span aria-hidden="true" className="text-text/40">•</span>
                        <span>{dateLabel}</span>
                      </>
                    ) : null}
                  </div>

                  {review.sourceUrl ? (
                    <a
                      href={review.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read full review by ${review.reviewerName} on ${review.source}`}
                      className="inline-flex items-center gap-1 font-sans text-[12.5px] font-medium text-[#E8832A] underline-offset-4 transition-colors hover:text-forest hover:underline sm:text-[13.5px]"
                    >
                      <span>Read more</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : null}
                </div>

                <div className="mt-6 border-t border-border/80 pt-5">
                  <p className="font-sans text-[14px] font-normal text-forest sm:text-[15px]">
                    — {review.reviewerName}
                  </p>
                  {review.tripSubtitle ? (
                    <p className="mt-1 font-sans text-[12px] text-text/55 sm:text-[13px]">
                      {review.tripSubtitle}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
