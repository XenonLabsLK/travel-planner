import { Container } from "@/components/ui/Container";
import { ArchPhotoFrame } from "@/components/ui/ArchPhotoFrame";
import Link from "next/link";
import type { ReactNode } from "react";
import { guideData } from "@/data/home";
import { LotusPageBreaker } from "../tours/LotusPageBreaker";
import type { OverallRatings } from "@/sanity/queries/reviews";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";

function GoogleIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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

function TripAdvisorIcon() {
  return (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#34E0A1" />
      <path
        fill="#233128"
        d="M12 7.4c-2.3 0-4.36.74-5.95 1.96L4.6 8.3l.72 1.83A4.1 4.1 0 0 0 4.3 12.8a4.1 4.1 0 0 0 4.1 4.1c1.48 0 2.77-.78 3.49-1.95l.11.18.11-.18a4.1 4.1 0 0 0 3.49 1.95 4.1 4.1 0 0 0 4.1-4.1c0-1.02-.38-1.95-1.02-2.67L19.4 8.3l-1.45 1.06A9.85 9.85 0 0 0 12 7.4zm-3.6 8.1a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4zm7.2 0a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4zm-7.2-4.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm7.2 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"
      />
    </svg>
  );
}

function FiveStars() {
  return (
    <span
      className="inline-flex items-center gap-0.5 text-amber"
      aria-label="5 out of 5 stars"
    >
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

function StarIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 fill-current text-amber"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

/** Compact pill used beside the portrait's amber pin on tablet/desktop. */
function CompactPill({
  href,
  ariaLabel,
  icon,
  value,
}: {
  href?: string | null;
  ariaLabel: string;
  icon: ReactNode;
  value: string;
}) {
  const className =
    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border bg-white/85 px-3 font-sans text-[13px] font-semibold leading-none text-forest shadow-[0_1px_2px_rgba(35,49,40,0.04)] backdrop-blur-sm transition-colors";

  const content = (
    <>
      {icon}
      <span className="inline-flex lg:hidden">
        <StarIcon />
      </span>
      <span className="hidden lg:inline-flex">
        <FiveStars />
      </span>
      <span>{value}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={`${className} hover:border-amber hover:bg-amber/10`}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={className} aria-label={ariaLabel}>
      {content}
    </div>
  );
}

export interface GuideSectionData {
  portraitUrl?: string | null;
}

export function GuideSection({
  data,
  overallRatings,
}: {
  data: GuideSectionData | null;
  overallRatings?: OverallRatings | null;
}) {
  const googleReviewCount = overallRatings?.google?.count ?? 125;
  const tripadvisorReviewCount = overallRatings?.tripadvisor?.count ?? 35;
  const googleValue =
    overallRatings?.google?.value != null
      ? `${overallRatings.google.value.toFixed(1)} · ${googleReviewCount}`
      : String(googleReviewCount);
  const tripadvisorValue =
    overallRatings?.tripadvisor?.value != null
      ? `${overallRatings.tripadvisor.value.toFixed(1)} · ${tripadvisorReviewCount}`
      : String(tripadvisorReviewCount);

  return (
    <section
      id="guide"
      className="bg-background pt-20 pb-4 text-text sm:pt-24 sm:pb-6 lg:pt-28 lg:pb-8"
    >
      <Container>
        <div className="w-full">
          <Reveal>
            <blockquote className="mx-auto w-fit text-left font-handwriting text-3xl font-normal leading-[1.35] text-forest sm:text-4xl lg:text-[48px]">
              <span className="block">
                &ldquo;Every backroad and quiet trail feels
              </span>
              <span className="mt-1 block sm:pl-28 lg:pl-44">
                different with a local beside you...&rdquo;
              </span>
            </blockquote>
          </Reveal>

          <div className="mt-10 grid gap-12 md:mt-12 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-16">
            {/* Sticky portrait + rating pills */}
            <div className="md:sticky md:top-24 md:self-start">
              {data?.portraitUrl && (
                <div className="relative mx-auto w-full max-w-[330px] md:max-w-none">
                  {/* Compact rating pills flanking the amber pin */}
                  <div className="absolute inset-x-0 top-0 z-20 mx-auto flex h-[42px] max-w-[360px] items-center justify-between gap-2 lg:max-w-none">
                    <CompactPill
                      href={overallRatings?.google?.sourceUrl}
                      ariaLabel={`Google reviews: ${googleValue}`}
                      icon={<GoogleIcon />}
                      value={googleValue}
                    />
                    <CompactPill
                      href={overallRatings?.tripadvisor?.sourceUrl}
                      ariaLabel={`TripAdvisor reviews: ${tripadvisorValue}`}
                      icon={<TripAdvisorIcon />}
                      value={tripadvisorValue}
                    />
                  </div>

                  <ArchPhotoFrame
                    src={data.portraitUrl}
                    alt={guideData.image.alt}
                    leftCaption="Praneeth Moremada"
                    rightCaption="LOCAL HOST"
                    accentClassName="mb-16 lg:mb-8"
                  />
                </div>
              )}

              <StaggerGroup
                className={`mt-8 flex w-full flex-col items-center gap-3 ${
                  data?.portraitUrl ? "hidden" : ""
                }`}
              >
                {/* Google Reviews Pill — links to Google review page when set */}
                <StaggerItem className="flex w-full justify-center">
                  {overallRatings?.google?.sourceUrl ? (
                    <a
                      href={overallRatings.google.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read our Google reviews (${googleReviewCount} reviews). Opens Google.`}
                      className="inline-flex h-auto min-h-11 w-full max-w-[360px] shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border bg-white/75 px-4 py-2 text-center shadow-[0_1px_2px_rgba(35,49,40,0.04)] transition-colors hover:border-amber hover:bg-amber/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                    >
                      <GoogleIcon />
                      <FiveStars />
                      {overallRatings?.google?.value != null && (
                        <span className="font-sans text-sm font-semibold leading-none text-forest">
                          {overallRatings.google.value.toFixed(1)}
                        </span>
                      )}
                      <span className="whitespace-normal text-center font-sans text-[13px] font-medium leading-none text-forest sm:whitespace-nowrap sm:text-sm">
                        &bull; {googleReviewCount} &middot; Excellent on Google
                      </span>
                    </a>
                  ) : (
                    <div className="inline-flex h-auto min-h-11 w-full max-w-[360px] shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border bg-white/75 px-4 py-2 text-center shadow-[0_1px_2px_rgba(35,49,40,0.04)]">
                      <GoogleIcon />
                      <FiveStars />
                      {overallRatings?.google?.value != null && (
                        <span className="font-sans text-sm font-semibold leading-none text-forest">
                          {overallRatings.google.value.toFixed(1)}
                        </span>
                      )}
                      <span className="whitespace-normal text-center font-sans text-[13px] font-medium leading-none text-forest sm:whitespace-nowrap sm:text-sm">
                        &bull; {googleReviewCount} &middot; Excellent on Google
                      </span>
                    </div>
                  )}
                </StaggerItem>

                {/* TripAdvisor Pill — links to TripAdvisor review page when set */}
                <StaggerItem className="flex w-full justify-center">
                  {overallRatings?.tripadvisor?.sourceUrl ? (
                    <a
                      href={overallRatings.tripadvisor.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read our TripAdvisor reviews (${tripadvisorReviewCount} reviews). Opens TripAdvisor.`}
                      className="inline-flex h-auto min-h-11 w-full max-w-[360px] shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border bg-white/75 px-4 py-2 text-center shadow-[0_1px_2px_rgba(35,49,40,0.04)] transition-colors hover:border-amber hover:bg-amber/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                    >
                      <TripAdvisorIcon />
                      <FiveStars />
                      {overallRatings?.tripadvisor?.value != null && (
                        <span className="font-sans text-sm font-semibold leading-none text-forest">
                          {overallRatings.tripadvisor.value.toFixed(1)}
                        </span>
                      )}
                      <span className="whitespace-normal text-center font-sans text-[13px] font-medium leading-none text-forest sm:whitespace-nowrap sm:text-sm">
                        {tripadvisorReviewCount} &bull; Travelers&apos; Choice
                      </span>
                    </a>
                  ) : (
                    <div className="inline-flex h-auto min-h-11 w-full max-w-[360px] shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-border bg-white/75 px-4 py-2 text-center shadow-[0_1px_2px_rgba(35,49,40,0.04)]">
                      <TripAdvisorIcon />
                      <FiveStars />
                      {overallRatings?.tripadvisor?.value != null && (
                        <span className="font-sans text-sm font-semibold leading-none text-forest">
                          {overallRatings.tripadvisor.value.toFixed(1)}
                        </span>
                      )}
                      <span className="whitespace-normal text-center font-sans text-[13px] font-medium leading-none text-forest sm:whitespace-nowrap sm:text-sm">
                        {tripadvisorReviewCount} &bull; Travelers&apos; Choice
                      </span>
                    </div>
                  )}
                </StaggerItem>
              </StaggerGroup>
            </div>

            {/* Editorial copy & CTA */}
            <div className="flex flex-col">
              <Reveal>
                <span className="font-serif text-[21px] italic tracking-normal text-amber sm:text-[23px]">
                  {guideData.eyebrow}
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h2
                  id="guide-section-heading"
                  className="mt-2 font-serif text-[34px] font-normal leading-[1.2] tracking-tight text-forest sm:text-[40px] md:text-[36px] lg:text-[54px]"
                >
                  {guideData.headline}
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[720px] font-sans text-[16px] leading-[1.7] font-normal tracking-normal text-text/85 sm:text-[18px] lg:text-[20px] lg:leading-[1.75]">
                  <strong className="font-semibold text-forest">
                    {guideData.lead}
                  </strong>{" "}
                  {guideData.body}
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-6 flex">
                  <Link
                    href={guideData.readMoreCta.href}
                    className="group inline-flex items-center gap-1.5 border-b border-[#FF8000]/70 pb-1.2 pr-1 text-[14.5px] font-medium text-black transition-colors hover:border-[#FF8000]"
                  >
                    <span>{guideData.readMoreCta.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-[#FF8000] font-semibold transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <hr className="mt-10 mb-5 border-t border-border" />
              </Reveal>

              <Reveal delay={0.15}>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <span className="font-handwriting text-[28px] leading-none text-black sm:text-[32px]">
                    {guideData.signature}
                  </span>

                  <Link
                    href={guideData.primaryCta.href}
                    className="group inline-flex items-center gap-3 text-[14.5px] font-semibold text-black/80 transition-colors hover:text-black"
                  >
                    <span>{guideData.primaryCta.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-[#FF8000] text-base transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          <LotusPageBreaker />
        </div>
      </Container>
    </section>
  );
}
