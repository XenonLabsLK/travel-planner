import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/layout/Footer";
import { CONTACT_PHONE_DISPLAY, SITE_URL } from "@/lib/tour-utils";
import { getAboutPageData } from "@/sanity/queries/aboutPage";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";

export const metadata: Metadata = {
  title: "About Praneeth | Sigiriya Private Driver & Trip Planner",
  description:
    "Meet Praneeth, a Sigiriya-born private tourist driver. He drives you across Sri Lanka in a private vehicle and arranges licensed guides at cultural sites.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About Praneeth | Travel with Praneeth",
    description:
      "Meet Praneeth, a Sigiriya-born private tourist driver. He drives you across Sri Lanka and arranges licensed guides at cultural sites.",
    url: `${SITE_URL}/about`,
    siteName: "Travel with Praneeth",
    type: "website",
  },
};

export default async function AboutPage() {
  const aboutData = await getAboutPageData();
  const hero = aboutData?.hero;

  const paragraphOne =
    hero?.paragraphOne ||
    "I’m Praneeth. Long before I drove travellers around Sigiriya, the shaded tank paths, the morning birdcalls in the dry-zone forest, and the quiet backroads between ancient capitals were simply home.";

  const paragraphTwo =
    hero?.paragraphTwo ||
    "I started Travel with Praneeth with one simple rule: never treat a trip like a rushed checklist. I drive you privately, and at cultural sites I arrange licensed guides so the history comes from someone who knows it properly.";

  const archImageUrl = hero?.archImageUrl;
  const archImageAlt = hero?.archImageAlt || "Sigiriya Home Base";
  const featuredReview = aboutData?.featuredReview;

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section
          aria-labelledby="about-hero-heading"
          className="w-full bg-background pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32"
        >
          <Container className="!max-w-[1140px] !px-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Headline, Editable Paragraphs & Signature */}
            <div className="lg:col-span-7">
              <h1
                id="about-hero-heading"
                className="font-serif text-[40px] sm:text-[52px] lg:text-[58px] font-normal leading-[1.08] tracking-tight text-forest"
              >
                <span className="block">
                  Where my story begins <em>in Sigiriya</em>
                </span>
              </h1>

              <div className="mt-7 max-w-[560px] space-y-5 font-sans text-[16px] sm:text-[17.5px] leading-[1.68] text-text/80">
                <p>{paragraphOne}</p>
                <p>{paragraphTwo}</p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6 sm:gap-8">
                <span className="font-handwriting text-[24px] sm:text-[28px] text-forest/90">
                  — Praneeth, Sigiriya
                </span>
              </div>
            </div>

            {/* Right Column: Editable Arch Photo + Fixed Captions */}
            <div className="lg:col-span-5">
              <div className="mx-auto w-full max-w-[430px] lg:ml-auto lg:mr-0">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-full rounded-b-[18px] border border-border/80 bg-[#ECE7DB]">
                  {archImageUrl ? (
                    <Image
                      src={archImageUrl}
                      alt={archImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 430px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center px-6 text-center">
                      <span className="font-sans text-[21px] font-medium text-forest/80">
                        {archImageAlt}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-4 font-sans text-[11.5px] tracking-[0.14em] uppercase">
                  <span className="text-text/60">
                    SIGIRIYA · CENTRAL PROVINCE
                  </span>
                  <span className="font-medium text-[#E8832A]">
                    10+ YEARS ON THE ROAD
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Stats Strip */}
        <section
          aria-label="Key milestones"
          className="w-full bg-background pb-20 sm:pb-24"
        >
          <Container className="!max-w-[1140px] !px-6">
            <div className="grid grid-cols-1 gap-10 border-y border-border/80 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-14">
              {/* 1. Tour / Guests Count (from Sanity) */}
              <div>
                <p className="font-serif text-[42px] sm:text-[46px] font-normal leading-none tracking-tight text-forest">
                  {aboutData?.tourCount || "250"}+
                </p>
                <p className="mt-4 font-sans text-[11.5px] font-semibold tracking-[0.14em] uppercase text-forest">
                  GUESTS HOSTED
                </p>
                <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-text/75">
                  Solo travelers, couples, and families from 30+ countries.
                </p>
              </div>

              {/* 2. Rating */}
              <div>
                <p className="font-serif text-[42px] sm:text-[46px] font-normal leading-none tracking-tight text-forest">
                  5.0 ★
                </p>
                <p className="mt-4 font-sans text-[11.5px] font-semibold tracking-[0.14em] uppercase text-forest">
                  GOOGLE &amp; TRIPADVISOR
                </p>
                <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-text/75">
                  150+ verified five-star reviews from independent travelers.
                </p>
              </div>

              {/* 3. Private Journeys */}
              <div>
                <p className="font-serif text-[42px] sm:text-[46px] font-normal leading-none tracking-tight text-forest">
                  100%
                </p>
                <p className="mt-4 font-sans text-[11.5px] font-semibold tracking-[0.14em] uppercase text-forest">
                  PRIVATE JOURNEYS
                </p>
                <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-text/75">
                  Never shared with strangers—your vehicle and timing stay yours.
                </p>
              </div>

              {/* 4. Provinces */}
              <div>
                <p className="font-serif text-[42px] sm:text-[46px] font-normal leading-none tracking-tight text-forest">
                  9 Provinces
                </p>
                <p className="mt-4 font-sans text-[11.5px] font-semibold tracking-[0.14em] uppercase text-forest">
                  ISLAND-WIDE ROUTES
                </p>
                <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-text/75">
                  From dry-zone kingdoms and tea hills to quiet southern bays.
                </p>
              </div>
            </div>
          </Container>
        </section>
        {/* Photos with Guests (6 Slots) */}
        <section
          aria-labelledby="guest-photos-heading"
          className="w-full bg-background pb-20 sm:pb-28"
        >
          <Container className="!max-w-[1140px] !px-6">
            <div className="max-w-[620px]">
              <h2
                id="guest-photos-heading"
                className="font-serif text-[32px] sm:text-[40px] lg:text-[44px] font-normal leading-[1.15] tracking-tight text-forest"
              >
                Moments shared <em>along the way.</em>
              </h2>
              <p className="mt-3.5 font-sans text-[16px] sm:text-[17px] leading-[1.65] text-text/75">
                A few snapshots from mornings on the rock, tea-country train
                crossings, and quiet village stops with guests who started as
                strangers and left as friends.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {Array.from({ length: 6 }).map((_, index) => {
                const photo = aboutData?.guestPhotos?.[index];

                return (
                  <div
                    key={photo?._key || `guest-photo-slot-${index}`}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-border/80 bg-[#ECE7DB]"
                  >
                    {photo?.url ? (
                      <Image
                        src={photo.url}
                        alt={photo.alt || `Guest photo ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center px-6 text-center">
                        <span className="font-sans text-[15px] font-medium text-forest/65">
                          Guest Photo {index + 1}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
        {/* What Traveling With a Local Host Feels Like */}
        <section
          aria-labelledby="local-host-heading"
          className="w-full bg-background pb-20 sm:pb-28"
        >
          <Container className="!max-w-[1140px] !px-6">
            <div className="max-w-[660px]">
              <h2
                id="local-host-heading"
                className="font-serif text-[36px] sm:text-[44px] lg:text-[50px] font-normal leading-[1.12] tracking-tight text-forest"
              >
                What traveling with a local host actually feels like
              </h2>
              <p className="mt-4 font-sans text-[16px] sm:text-[17.5px] leading-[1.65] text-text/75">
                The difference between hiring a taxi and traveling with someone
                who calls the island home shows up in small, quiet moments along
                the road.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
              {/* 01 */}
              <div className="border-t border-border/80 pt-7">
                <p className="font-serif italic text-[22px] sm:text-[24px] leading-none text-[#E8832A]">
                  01
                </p>
                <h3 className="mt-4 font-serif text-[23px] sm:text-[25px] font-normal leading-[1.25] text-forest">
                  Paced by daylight, not a clock
                </h3>
                <p className="mt-3.5 font-sans text-[15px] sm:text-[15.5px] leading-[1.68] text-text/75">
                  We climb Sigiriya at first light while the stone is cool, rest
                  in garden shade during midday heat, and time safaris when
                  elephants actually move toward the water.
                </p>
              </div>

              {/* 02 */}
              <div className="border-t border-border/80 pt-7">
                <p className="font-serif italic text-[22px] sm:text-[24px] leading-none text-[#E8832A]">
                  02
                </p>
                <h3 className="mt-4 font-serif text-[23px] sm:text-[25px] font-normal leading-[1.25] text-forest">
                  Wildlife &amp; village respect first
                </h3>
                <p className="mt-3.5 font-sans text-[15px] sm:text-[15.5px] leading-[1.68] text-text/75">
                  Before every jeep safari, I check with park trackers on herd
                  movements so we choose the least crowded reserve and keep a
                  calm, respectful distance from the animals.
                </p>
              </div>

              {/* 03 */}
              <div className="border-t border-border/80 pt-7">
                <p className="font-serif italic text-[22px] sm:text-[24px] leading-none text-[#E8832A]">
                  03
                </p>
                <h3 className="mt-4 font-serif text-[23px] sm:text-[25px] font-normal leading-[1.25] text-forest">
                  Honest pricing, zero commission traps
                </h3>
                <p className="mt-3.5 font-sans text-[15px] sm:text-[15.5px] leading-[1.68] text-text/75">
                  No surprise detours to overpriced tourist emporiums. You get
                  clear upfront vehicle and guiding rates, direct site-gate
                  tickets, and genuine local lunch spots.
                </p>
              </div>
            </div>
          </Container>
        </section>
        {/* Guide Credentials, Languages & Pickups */}
        <section
          aria-labelledby="guide-details-heading"
          className="w-full bg-background pb-20 sm:pb-28"
        >
          <Container className="!max-w-[1140px] !px-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Image from Sanity */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[22px] border border-border/80 bg-[#ECE7DB]">
                {aboutData?.guideDetails?.imageUrl ? (
                  <Image
                    src={aboutData.guideDetails.imageUrl}
                    alt={
                      aboutData.guideDetails.imageAlt ||
                      "Praneeth, private tourist driver in Sri Lanka"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center px-6 text-center">
                    <span className="font-sans text-[17px] font-medium text-forest/70">
                      Driver &amp; Vehicle Photo
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Hardcoded Heading/Copy + Sanity Licence, Languages & Pickups */}
            <div className="lg:col-span-7">
              <h2
                id="guide-details-heading"
                className="font-serif text-[34px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.12] tracking-tight text-forest"
              >
                Licensed, local, and ready <em>wherever you land.</em>
              </h2>

              <p className="mt-4 max-w-[580px] font-sans text-[16px] sm:text-[17px] leading-[1.68] text-text/75">
                Registered with the Sri Lanka Tourism Development Authority as a
                tourist driver, I handle your transfers, driving and day-to-day
                logistics in a private, air-conditioned vehicle. At cultural
                sites, I arrange licensed local guides so the history comes from
                the right expert.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border/80 pt-8 sm:grid-cols-2">
                {/* Left sub-column: Licence & Languages (from Sanity) */}
                <div className="space-y-6">
                  <div>
                    <p className="font-sans text-[11.5px] font-semibold tracking-[0.14em] uppercase text-forest">
                      LICENCE
                    </p>
                    <p className="mt-2.5 font-sans text-[15.5px] leading-[1.65] text-text/80">
                      {aboutData?.guideDetails?.licence ||
                        "SLTDA Tourist Driver (Driving Only)"}
                    </p>
                  </div>

                  <div>
                    <p className="font-sans text-[11.5px] font-semibold tracking-[0.14em] uppercase text-forest">
                      LANGUAGES
                    </p>
                    <ul className="mt-2.5 space-y-1.5 font-sans text-[15.5px] leading-[1.6] text-text/80">
                    {(aboutData?.guideDetails?.languages &&
                    aboutData.guideDetails.languages.length > 0
                        ? aboutData.guideDetails.languages
                        : ["English", "Sinhala"]
                    ).map((language) => (
                        <li key={language}>{language}</li>
                    ))}
                    </ul>
                  </div>
                </div>

                {/* Right sub-column: Pickups (from Sanity) */}
                <div>
                  <p className="font-sans text-[11.5px] font-semibold tracking-[0.14em] uppercase text-forest">
                    PICKUPS &amp; DROP-OFFS
                  </p>
                  <ul className="mt-2.5 space-y-1.5 font-sans text-[15.5px] leading-[1.6] text-text/80">
                    {(aboutData?.guideDetails?.pickups &&
                    aboutData.guideDetails.pickups.length > 0
                      ? aboutData.guideDetails.pickups
                      : [
                          "Bandaranaike International Airport (CMB)",
                          "Colombo & Negombo",
                          "Sigiriya & Cultural Triangle",
                          "Kandy & Hill Country",
                        ]
                    ).map((pickup) => (
                      <li key={pickup}>{pickup}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>
        <LotusPageBreaker />
        {featuredReview ? (
          <section
            aria-label="Featured customer review"
            className="w-full bg-background pb-16 sm:pb-20"
          >
            <Container className="!max-w-[1140px] !px-6">
              <div className="border-b border-border/80 pb-10 text-center sm:pb-14">
                <blockquote className="mx-auto max-w-[1050px] font-serif text-[25px] leading-[1.35] font-normal text-forest sm:text-[33px] lg:text-[42px]">
                  “{featuredReview.quote}”
                </blockquote>
                <p className="mt-6 font-sans text-[14px] text-text/65 sm:text-[15px]">
                  — {featuredReview.reviewerName} ·{" "}
                  {featuredReview.platformVerified ? "Verified " : ""}
                  {featuredReview.source} Review
                </p>
              </div>
            </Container>
          </section>
        ) : null}
        {/* Final CTA: Ready when you are */}
        <section
          aria-labelledby="about-cta-heading"
          className="w-full bg-background pt-4 pb-24 sm:pb-32"
        >
          <Container>
            <div className="mx-auto max-w-[780px] text-center">
              <p className="font-handwriting text-[26px] sm:text-[30px] leading-none text-[#E8832A]">
                Ready when you are
              </p>

              <h2
                id="about-cta-heading"
                className="mt-4 font-serif text-[38px] sm:text-[50px] lg:text-[56px] font-normal leading-[1.12] tracking-tight text-forest"
              >
                Tell me about the Sri Lanka you want to see.
              </h2>

              <p className="mx-auto mt-5 max-w-[540px] font-sans text-[15.5px] sm:text-[17px] leading-[1.65] text-text/75">
                Share your dates, arrival airport, or favorite corners—I&rsquo;ll
                reply personally with route ideas and honest timing.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#E08A1E] px-7 py-3.5 font-sans text-[14.5px] font-medium text-forest transition-colors hover:bg-[#cf7c15]"
                >
                  Plan Your Tour
                </a>

                <a
                  href={`https://wa.me/${CONTACT_PHONE_DISPLAY.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-sans text-[14.5px] font-medium text-forest/80 transition-colors hover:text-forest"
                >
                  <span>Message on WhatsApp</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </Container>
        </section>
        
      </main>
      <Footer />
    </>
  );
}