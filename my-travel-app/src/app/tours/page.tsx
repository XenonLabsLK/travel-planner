import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
import { getOverallRatings } from "@/sanity/queries/reviews";
import { Reveal } from "@/components/motion/primitives";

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
  const reviewRatings = [
    overallRatings.google
      ? { source: "Google" as const, rating: overallRatings.google }
      : null,
    overallRatings.tripadvisor
      ? { source: "Tripadvisor" as const, rating: overallRatings.tripadvisor }
      : null,
  ].filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <>
      <Header />
      <main className="min-w-0 w-full bg-background text-forest">
        <SectionStack className="pb-[var(--section-gap)]">
          <section className="w-full">
            {/* Cinematic full-bleed hero */}
            <Reveal>
              <div className="relative min-h-[100svh] w-full overflow-hidden bg-forest text-white">
                <div className="hero-media-zoom absolute inset-0">
                  <SanityHeroImage
                    image={content?.featuredImage}
                    desktopWidth={1800}
                    desktopHeight={1000}
                    coverMobile
                    priority
                    className="absolute inset-0"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
                />

                <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1240px] flex-col justify-end px-5 pt-28 pb-10 sm:px-8 sm:pb-14 lg:px-6 lg:pb-20">
                  <div className="ml-auto flex w-full max-w-[760px] flex-col items-end text-right">
                    {reviewRatings.length > 0 ? (
                      <div className="mb-6 flex max-w-full items-center divide-x divide-forest/15 overflow-hidden rounded-full bg-white/95 shadow-md backdrop-blur-sm">
                        {reviewRatings.map(({ source, rating }) => (
                          <a
                            key={source}
                            href={rating.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-9 min-w-0 items-center gap-1.5 px-2.5 font-[family-name:var(--font-dm-sans)] text-xs text-forest transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-forest sm:min-h-11 sm:gap-2 sm:px-4 sm:text-sm"
                            aria-label={`${rating.value.toFixed(2)} out of 5 on ${source}${rating.count ? `, based on ${rating.count} reviews` : ""} as of ${rating.asOf}; open ${source} reviews`}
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
                            {rating.count ? (
                              <span className="text-[10px] text-forest/65 sm:text-xs">
                                {rating.count.toLocaleString()}
                              </span>
                            ) : null}
                          </a>
                        ))}
                      </div>
                    ) : null}

                    <h1 className="font-serif text-[clamp(2.15rem,7.5vw,3.1rem)] leading-[1.06] font-semibold text-white sm:text-6xl lg:text-[68px]">
                      {toursPageCopy.titleLineOne}
                      <br />
                      {toursPageCopy.titleLineTwoPrefix}{" "}
                      <span className="relative inline-block rounded-md bg-amber px-2 text-forest">
                        {/* {toursPageCopy.brandName} */}
                        Praneeth
                      </span>
                    </h1>

                    <p className="mt-5 max-w-[540px] font-[family-name:var(--font-dm-sans)] text-sm leading-[1.6] text-white/80 sm:text-base">
                      {toursPageCopy.introduction}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                      <Link
                        href="#featured-tours"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/35 px-6 font-[family-name:var(--font-dm-sans)] text-sm font-medium text-white/90 backdrop-blur-sm transition-colors hover:border-white/70 hover:bg-white/10"
                      >
                        {toursPageCopy.sectionTitle}
                        <span aria-hidden="true">↓</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div
              id="plan-your-tour"
              className="mx-auto w-full max-w-[1240px] scroll-mt-28 px-5 sm:px-8 lg:px-6"
            >
              <TourInquiry />
            </div>
          </section>

          <LotusPageBreaker bare />

          <TourGrid tours={tours} />
        </SectionStack>
      </main>
      <Footer />
    </>
  );
}
