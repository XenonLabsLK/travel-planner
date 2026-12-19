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
import { getOverallRatings } from "@/sanity/queries/reviews";
import { MaskLine, MaskWords, RevealBlur } from "@/components/motion/primitives";
import { HeroParallax } from "@/components/motion/HeroParallax";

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
            <HeroParallax
              media={
                <div className="absolute inset-0">
                  <SanityHeroImage
                    image={content?.featuredImage}
                    desktopWidth={1920}
                    desktopHeight={1080}
                    mobileWidth={900}
                    mobileHeight={1500}
                    coverMobile
                    priority
                    cropStartPx={150}
                    className="absolute inset-0"
                  />
                </div>
              }
            >
              <div className="ml-auto flex w-full max-w-[760px] flex-col items-end text-right">
                    {reviewRatings.length > 0 ? (
                      <div className="mb-6 flex max-w-full items-center divide-x divide-forest/15 overflow-hidden rounded-full bg-white/95 shadow-md">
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
                              unoptimized={source === "Tripadvisor"}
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
                      <MaskWords text={toursPageCopy.titleLineOne} />
                      <br />
                      <MaskWords
                        text={toursPageCopy.titleLineTwoPrefix}
                        delay={0.1}
                      />{" "}
                      <MaskLine delay={0.2}>
                        <span className="relative inline-block rounded-md bg-amber px-2 text-forest">
                          {/* {toursPageCopy.brandName} */}
                          Praneeth
                        </span>
                      </MaskLine>
                    </h1>

                    <RevealBlur delay={0.3}>
                      <p className="mt-5 max-w-[540px] font-[family-name:var(--font-dm-sans)] text-sm leading-[1.6] text-white/80 sm:text-base">
                        {toursPageCopy.introduction}
                      </p>
                    </RevealBlur>
              </div>
            </HeroParallax>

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
