import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { TourGrid } from "@/components/tours/TourGrid";
import { toursPageCopy } from "@/data/toursPage";
import { getToursLandingPage } from "@/sanity/queries/tours";

export const metadata: Metadata = {
  title: "Tours | Praneeth Tours",
};

function InquiryField({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="hidden min-w-0 flex-1 scale-[0.95] flex-col justify-center rounded-[20px] border border-[#E6E3DC] bg-[#FAF9F6] px-5 py-4 sm:flex">
      <span className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.1em] text-forest/55">
        {label}
      </span>
      <input
        aria-label={label}
        type={type}
        placeholder={placeholder}
        className="mt-1 min-h-7 w-full min-w-0 bg-transparent font-[family-name:var(--font-dm-sans)] text-base font-semibold text-forest outline-none placeholder:text-sm placeholder:font-normal placeholder:text-forest/45"
      />
    </label>
  );
}

export default async function ToursPage() {
  const content = await getToursLandingPage();
  const tours = content?.tours ?? [];
  const featuredTour = content?.featuredTour;
  const featuredTitle = content?.featuredTitle ?? featuredTour?.title;
  const featuredSummary = content?.featuredSummary ?? featuredTour?.summary;
  const reviewRatings = [
    { source: "Google", rating: content?.googleReviewRating },
    { source: "Tripadvisor", rating: content?.tripadvisorReviewRating },
  ].filter(
    (
      entry,
    ): entry is {
      source: "Google" | "Tripadvisor";
      rating: NonNullable<typeof entry.rating>;
    } => Boolean(entry.rating),
  );

  return (
    <>
      <Header />
      <main className="min-w-0 w-full bg-background text-forest">
        <section className="mx-auto max-w-[1240px] px-5 pb-0 pt-28 text-center sm:px-8 sm:pt-40 lg:px-0 lg:pb-6">
          <h1 className="mx-auto max-w-5xl font-serif text-[clamp(2rem,8.5vw,2.625rem)] leading-[1.04] font-semibold sm:text-6xl lg:text-[68px]">
            {toursPageCopy.titleLineOne}
            <br />
            {toursPageCopy.titleLineTwoPrefix}{" "}
            <span className="rounded-md bg-amber px-2 text-forest">
              {toursPageCopy.brandName}
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-[760px] font-[family-name:var(--font-dm-sans)] text-base leading-[1.55] text-forest/70 sm:text-lg">
            {toursPageCopy.introduction}
          </p>

          <div className="relative mt-8 aspect-[2.88] min-h-[360px] w-full overflow-hidden rounded-[26px] text-left sm:mt-10 sm:min-h-[520px]">
            <SanityImageFrame
              image={content?.featuredImage}
              width={1800}
              height={760}
              sizes="(max-width: 1240px) 100vw, 1240px"
              priority
              className="absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />

            {reviewRatings.length > 0 ? (
              <div className="absolute right-3 top-3 flex max-w-[calc(100%-2rem)] items-center divide-x divide-forest/15 overflow-hidden rounded-full bg-white/95 shadow-md backdrop-blur-sm sm:right-8 sm:top-8">
                {reviewRatings.map(({ source, rating }) => (
                  <a
                    key={source}
                    href={rating.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 px-2.5 font-[family-name:var(--font-dm-sans)] text-xs text-forest transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-forest sm:min-h-11 sm:gap-2 sm:px-4 sm:text-sm"
                    aria-label={`${rating.value.toFixed(2)} out of 5 on ${source}, based on ${rating.count} reviews as of ${rating.asOf}; open ${source} reviews`}
                  >
                    <span className="text-amber" aria-hidden="true">
                      ★
                    </span>
                    <strong>{rating.value.toFixed(2)}</strong>
                    <Image
                      src={
                        source === "Google"
                          ? "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                          : "https://cdn.simpleicons.org/tripadvisor/34E0A1"
                      }
                      alt={`${source} logo`}
                      width={source === "Google" ? 55 : 18}
                      height={18}
                      className={
                        source === "Google"
                          ? "h-3 w-auto sm:h-[18px]"
                          : "h-3 w-3 sm:h-[18px] sm:w-[18px]"
                      }
                      unoptimized
                    />
                    <span className="text-[10px] text-forest/65 sm:text-xs">
                      {rating.count.toLocaleString()}
                    </span>
                  </a>
                ))}
              </div>
            ) : null}

            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10 sm:pb-16">
              <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.1em] text-amber sm:text-sm">
                {toursPageCopy.featuredEyebrow}
              </p>
              {featuredTitle ? (
                <h2 className="mt-2 max-w-3xl font-[family-name:var(--font-cinzel-decorative)] text-[24px] leading-[1.08] font-bold text-background sm:mt-3 sm:text-[36px]">
                  {featuredTitle.split(" & ").map((part, index) => (
                    <span key={`${part}-${index}`} className="block">
                      {index > 0 ? `& ${part}` : part}
                    </span>
                  ))}
                </h2>
              ) : null}
              {featuredSummary ? (
                <p className="mt-2 max-w-3xl font-[family-name:var(--font-dm-sans)] text-[13px] leading-5 text-background/85 sm:text-sm sm:leading-6">
                  {featuredSummary}
                </p>
              ) : null}
            </div>
          </div>

          <div
            id="inquiry"
            className="relative z-10 mx-auto mt-4 grid max-w-[1020px] scroll-mt-24 gap-3 rounded-none border-0 bg-transparent p-0 text-left shadow-none sm:-mt-8 sm:grid-cols-2 sm:rounded-[26px] sm:border sm:border-[#E5E3DE] sm:bg-white sm:p-3 sm:shadow-[0_16px_40px_rgba(35,49,40,0.12)] lg:-mt-[56px] lg:grid-cols-[1fr_1fr_1fr_1fr_auto]"
          >
            <InquiryField
              label={toursPageCopy.inquiry.departureFrom}
              placeholder="Enter departure city"
            />
            <InquiryField
              label={toursPageCopy.inquiry.destination}
              placeholder="Enter destination"
            />
            <InquiryField
              label={toursPageCopy.inquiry.departureDate}
              type="date"
            />
            <InquiryField
              label={toursPageCopy.inquiry.guests}
              placeholder="Enter number of guests"
            />
            <Link
              href="#featured-tours"
              className="inline-flex min-h-[74px] scale-[0.95] items-center justify-center gap-3 rounded-[20px] bg-amber px-7 font-[family-name:var(--font-dm-sans)] text-base font-semibold text-forest transition-transform transition-colors hover:scale-[0.97] hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:col-span-2 lg:col-span-1"
            >
              {toursPageCopy.inquiry.action}
              <svg
                aria-hidden="true"
                className="size-5 shrink-0"
                viewBox="0 0 12 16"
                fill="none"
              >
                <path
                  d="m3 2 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </section>

        <LotusPageBreaker />

        <TourGrid tours={tours} />
      </main>
      <Footer />
    </>
  );
}
