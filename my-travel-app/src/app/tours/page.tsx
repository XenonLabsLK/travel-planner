import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { SanityHeroImage } from "@/components/tours/SanityHeroImage";
import { SectionStack } from "@/components/tours/SectionStack";
import { TourGrid } from "@/components/tours/TourGrid";
import { TourInquiry } from "@/components/tours/TourInquiry";
import { toursPageCopy } from "@/data/toursPage";
import { SITE_NAME, SITE_URL } from "@/lib/tour-utils";
import { getToursLandingPage } from "@/sanity/queries/tours";
import type { TourReviewRatingData } from "@/sanity/queries/tours";
import { getOverallRatings } from "@/sanity/queries/reviews";

export const metadata: Metadata = {
  title: "Private Sri Lanka Tours & Day Trips | Travel with Praneeth",
  description:
    "Private Sri Lanka tours from Sigiriya with your own driver. Day trips to Sigiriya, Dambulla, Minneriya and Polonnaruwa, plus 3, 5 and 7-day itineraries planned around you.",
  alternates: { canonical: `${SITE_URL}/tours` },
  openGraph: {
    title: "Private Sri Lanka Tours & Day Trips | Travel with Praneeth",
    description:
      "Private Sri Lanka tours from Sigiriya with your own driver. Day trips and 3, 5 and 7-day itineraries planned around you.",
    url: `${SITE_URL}/tours`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default async function ToursPage() {
  const [content, overallRatings] = await Promise.all([
    getToursLandingPage(),
    getOverallRatings(),
  ]);
  const tours = content?.tours ?? [];
  const featuredTour = content?.featuredTour;
  const featuredTitle = content?.featuredTitle ?? featuredTour?.title;
  const featuredSummary = content?.featuredSummary ?? featuredTour?.summary;
  // Hero pills show the featured itinerary's own rating (value + link from the
  // tour document); the count comes from the single overall source.
  const reviewRatings = (
    [
      {
        source: "Google",
        rating: featuredTour?.googleReviewRating,
        count: overallRatings.google?.count,
      },
      {
        source: "Tripadvisor",
        rating: featuredTour?.tripadvisorReviewRating,
        count: overallRatings.tripadvisor?.count,
      },
    ] as Array<{
      source: "Google" | "Tripadvisor";
      rating: TourReviewRatingData | undefined;
      count: number | undefined;
    }>
  ).filter(
    (
      entry,
    ): entry is {
      source: "Google" | "Tripadvisor";
      rating: TourReviewRatingData;
      count: number | undefined;
    } => Boolean(entry.rating),
  );
  const overallCounts = {
    Google: overallRatings.google?.count,
    Tripadvisor: overallRatings.tripadvisor?.count,
  };

  return (
    <>
      <Header />
      <main className="min-w-0 w-full bg-background text-forest">
        <SectionStack className="pb-[var(--section-gap)]">
          <section className="mx-auto w-full max-w-[1240px] px-5 pt-28 text-center sm:px-8 sm:pt-40 lg:px-0">
            <h1 className="mx-auto max-w-5xl font-serif text-[clamp(2rem,8.5vw,2.625rem)] leading-[1.04] font-semibold sm:text-6xl lg:text-[68px]">
              {toursPageCopy.titleLineOne}
              <br />
              {toursPageCopy.titleLineTwoPrefix}{" "}
              <span className="rounded-md bg-amber px-2 text-forest">
                {/* {toursPageCopy.brandName} */}
                Praneeth
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-[760px] font-[family-name:var(--font-dm-sans)] text-base leading-[1.55] text-forest/70 sm:text-lg">
              {toursPageCopy.introduction}
            </p>

            <div className="relative mt-8 aspect-[2.88] min-h-[360px] w-full overflow-hidden rounded-[26px] text-left sm:mt-10 sm:min-h-[520px]">
              <SanityHeroImage
                image={content?.featuredImage ?? featuredTour?.featuredImage}
                desktopWidth={1800}
                desktopHeight={760}
                coverMobile
                priority
                className="absolute inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent sm:from-black/85 sm:via-black/35"
              />

              {reviewRatings.length > 0 ? (
                <div className="absolute right-3 top-3 flex max-w-[calc(100%-1.5rem)] items-center divide-x divide-forest/15 overflow-hidden rounded-full bg-white/95 shadow-md backdrop-blur-sm sm:right-8 sm:top-8 sm:max-w-[calc(100%-4rem)]">
                  {reviewRatings.map(({ source, rating, count }) => (
                    <a
                      key={source}
                      href={rating.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-9 min-w-0 items-center gap-1.5 px-2.5 font-[family-name:var(--font-dm-sans)] text-xs text-forest transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-forest sm:min-h-11 sm:gap-2 sm:px-4 sm:text-sm"
                      aria-label={`${rating.value.toFixed(2)} out of 5 on ${source}${count ? `, based on ${count} reviews` : ""} as of ${rating.asOf}; open ${source} reviews`}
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
                            ? "h-3 w-auto shrink-0 sm:h-[18px]"
                            : "h-3 w-3 shrink-0 sm:h-[18px] sm:w-[18px]"
                        }
                        unoptimized
                      />
                      {count ? (
                        <span className="text-[10px] text-forest/65 sm:text-xs">
                          {count.toLocaleString()}
                        </span>
                      ) : null}
                    </a>
                  ))}
                </div>
              ) : null}

              <div className="absolute inset-x-0 bottom-0 px-4 pb-4 sm:px-10 sm:pb-16">
                <p className="font-[family-name:var(--font-dm-sans)] text-[10px] font-semibold tracking-[0.1em] text-amber sm:text-sm">
                  {toursPageCopy.featuredEyebrow}
                </p>
                {featuredTitle ? (
                  <h2 className="mt-1 max-w-3xl font-[family-name:var(--font-cinzel-decorative)] text-[clamp(1.125rem,5vw,1.375rem)] leading-[1.15] font-bold text-background sm:mt-3 sm:text-[36px] sm:leading-[1.08]">
                    {featuredTitle.split(" & ").map((part, index) => (
                      <span key={`${part}-${index}`} className="block">
                        {index > 0 ? `& ${part}` : part}
                      </span>
                    ))}
                  </h2>
                ) : null}
                {featuredSummary ? (
                  <p className="mt-1.5 line-clamp-2 max-w-3xl font-[family-name:var(--font-dm-sans)] text-xs leading-[1.125rem] text-background/90 sm:mt-2 sm:text-sm sm:leading-6 sm:text-background/85 sm:line-clamp-none">
                    {featuredSummary}
                  </p>
                ) : null}
              </div>
            </div>

            <TourInquiry />
          </section>

          <LotusPageBreaker bare />

          <TourGrid tours={tours} overallCounts={overallCounts} />
        </SectionStack>
      </main>
      <Footer />
    </>
  );
}
