import type { Metadata } from "next";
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
  type = "text",
}: {
  label: string;
  type?: string;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col justify-center rounded-[20px] border border-[#E6E3DC] bg-[#FAF9F6] px-5 py-4">
      <span className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.1em] text-forest/55">
        {label}
      </span>
      <input
        aria-label={label}
        type={type}
        className="mt-1 min-h-7 w-full min-w-0 bg-transparent font-[family-name:var(--font-dm-sans)] text-base font-semibold text-forest outline-none"
      />
    </label>
  );
}

export default async function ToursPage() {
  const content = await getToursLandingPage();
  const tours = content?.tours ?? [];
  const rating = content?.reviewRating;
  const featuredTour = content?.featuredTour;

  return (
    <>
      <Header />
      <main className="min-w-0 w-full bg-background text-forest">
        <section className="mx-auto max-w-[1240px] px-5 pb-0 pt-36 text-center sm:px-8 sm:pt-40 lg:px-0">
          <h1 className="mx-auto max-w-5xl font-serif text-[42px] leading-[1.04] font-semibold sm:text-6xl lg:text-[68px]">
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

          <div className="relative mt-10 w-full aspect-[2.88] min-h-[330px] overflow-hidden rounded-[26px] text-left sm:min-h-[440px]">
            <SanityImageFrame
              image={content?.featuredImage}
              width={1800}
              height={625}
              sizes="(max-width: 1240px) 100vw, 1240px"
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-forest/10 via-transparent to-forest/65" />

            {rating ? (
              <a
                href={rating.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="absolute right-5 top-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-5 font-[family-name:var(--font-dm-sans)] text-sm text-forest shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:right-8 sm:top-8"
                aria-label={`${rating.value.toFixed(2)} out of 5 from ${rating.source}, based on ${rating.count} reviews as of ${rating.asOf}; open source reviews`}
              >
                <span className="text-amber" aria-hidden="true">
                  ★
                </span>
                <strong>{rating.value.toFixed(2)} / 5.0</strong>
                <span className="text-forest/60">
                  ({rating.count.toLocaleString()} Verified)
                </span>
              </a>
            ) : null}

            <div className="absolute inset-x-0 bottom-0 px-6 pb-8 sm:px-10 sm:pb-10">
              <p className="font-[family-name:var(--font-dm-sans)] text-sm font-semibold tracking-[0.1em] text-amber">
                {toursPageCopy.featuredEyebrow}
              </p>
              {featuredTour ? (
                <>
                  <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-[1.08] font-semibold text-background sm:text-5xl">
                    {featuredTour.title}
                  </h2>
                  <p className="mt-4 max-w-3xl font-[family-name:var(--font-dm-sans)] text-sm leading-6 text-background/85 sm:text-base">
                    {featuredTour.summary}
                  </p>
                </>
              ) : null}
            </div>
          </div>

          <div
            id="inquiry"
            className="relative z-10 mx-auto -mt-8 grid max-w-[1020px] gap-3 rounded-[26px] border border-[#E5E3DE] bg-white p-4 text-left shadow-[0_16px_40px_rgba(35,49,40,0.12)] sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]"
          >
            <InquiryField label={toursPageCopy.inquiry.departureFrom} />
            <InquiryField label={toursPageCopy.inquiry.destination} />
            <InquiryField
              label={toursPageCopy.inquiry.departureDate}
              type="date"
            />
            <InquiryField label={toursPageCopy.inquiry.guests} />
            <Link
              href="#featured-tours"
              className="inline-flex min-h-[74px] items-center justify-center gap-3 rounded-[20px] bg-amber px-7 font-[family-name:var(--font-dm-sans)] text-base font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <span aria-hidden="true">⌕</span>
              {toursPageCopy.inquiry.action}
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
