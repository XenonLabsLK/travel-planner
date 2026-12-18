import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/layout/Footer";
import { CONTACT_PHONE_DISPLAY, SITE_URL } from "@/lib/tour-utils";
import { getAboutPageData } from "@/sanity/queries/aboutPage";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { AboutStatValue } from "@/components/about/AboutStatValue";
import { AboutFeaturedReview } from "@/components/about/AboutFeaturedReview";
import {
  Parallax,
  Reveal,
  RevealBlur,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";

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

  const stats = [
    {
      value: String(aboutData?.tourCount || "250"),
      suffix: "+",
      label: "GUESTS HOSTED",
      description: "Solo travelers, couples, and families from 30+ countries.",
      span: "lg:col-span-4",
    },
    {
      value: "5.0",
      suffix: " ★",
      decimals: 1,
      label: "GOOGLE & TRIPADVISOR",
      description: "150+ verified five-star reviews from independent travelers.",
      span: "lg:col-span-3",
    },
    {
      value: "100",
      suffix: "%",
      label: "PRIVATE JOURNEYS",
      description:
        "Never shared with strangers—your vehicle and timing stay yours.",
      span: "lg:col-span-2",
    },
    {
      value: "9",
      suffix: " Provinces",
      label: "ISLAND-WIDE ROUTES",
      description:
        "From dry-zone kingdoms and tea hills to quiet southern bays.",
      span: "lg:col-span-3",
    },
  ] as const;

  const values = [
    {
      number: "01",
      title: "Paced by daylight, not a clock",
      body: "We climb Sigiriya at first light while the stone is cool, rest in garden shade during midday heat, and time safaris when elephants actually move toward the water.",
    },
    {
      number: "02",
      title: "Wildlife & village respect first",
      body: "Before every jeep safari, I check with park trackers on herd movements so we choose the least crowded reserve and keep a calm, respectful distance from the animals.",
    },
    {
      number: "03",
      title: "Honest pricing, zero commission traps",
      body: "No surprise detours to overpriced tourist emporiums. You get clear upfront vehicle and guiding rates, direct site-gate tickets, and genuine local lunch spots.",
    },
  ];

  const guestPhotoSlots = Array.from({ length: 6 }).map((_, index) => ({
    index,
    photo: aboutData?.guestPhotos?.[index],
  }));

  const photoLayouts = [
    "md:col-span-7 md:row-span-2",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
  ];

  return (
    <>
      <Header />
      <main className="overflow-x-clip bg-background text-forest">
        {/* Hero / story intro */}
        <section
          aria-labelledby="about-hero-heading"
          className="w-full pt-28 pb-14 sm:pt-32 sm:pb-18 lg:pt-36 lg:pb-20"
        >
          <Container className="!max-w-[1180px] !px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className="font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                    Meet your host
                  </p>
                </Reveal>

                <RevealBlur delay={0.05}>
                  <h1
                    id="about-hero-heading"
                    className="mt-5 max-w-[760px] font-serif text-[42px] leading-[1.04] font-normal tracking-tight text-forest sm:text-[56px] lg:text-[68px]"
                  >
                    <span className="block">
                      Where my story begins <em>in Sigiriya</em>
                    </span>
                  </h1>
                </RevealBlur>

                <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                  <Reveal delay={0.12}>
                    <div className="max-w-[580px] space-y-5 font-sans text-[16px] leading-[1.75] text-text/80 sm:text-[17.5px]">
                      <p>{paragraphOne}</p>
                      <p>{paragraphTwo}</p>
                    </div>
                  </Reveal>

                  <Reveal delay={0.2}>
                    <div className="lg:pb-2">
                      <span className="inline-block border-l border-amber/60 pl-4 font-handwriting text-[26px] leading-none text-forest/90 sm:text-[30px]">
                        — Praneeth, Sigiriya
                      </span>
                    </div>
                  </Reveal>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-4">
                <div className="mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0">
                  <Parallax distance={20}>
                    <Reveal delay={0.1}>
                      <div className="relative aspect-[4/4.9] w-full overflow-hidden rounded-t-[220px] rounded-b-[24px] border border-border/80 bg-[#ECE7DB] shadow-[0_20px_50px_-24px_rgba(35,49,40,0.28)]">
                        {archImageUrl ? (
                          <Image
                            src={archImageUrl}
                            alt={archImageAlt}
                            fill
                            priority
                            sizes="(max-width: 1024px) min(100vw - 3rem, 440px), 38vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center px-8 text-center">
                            <span className="font-sans text-[21px] font-medium text-forest/75">
                              {archImageAlt}
                            </span>
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/20 to-transparent"
                        />
                      </div>
                    </Reveal>
                  </Parallax>

                  <Reveal delay={0.2}>
                    <div className="mt-4 flex items-start justify-between gap-5 border-t border-border/70 pt-4 font-sans text-[11px] tracking-[0.16em] uppercase">
                      <span className="text-text/60">
                        SIGIRIYA · CENTRAL PROVINCE
                      </span>
                      <span className="text-right font-medium text-[#E8832A]">
                        5+ YEARS ON THE ROAD
                      </span>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Proof / milestones */}
        <section
          aria-label="Key milestones"
          className="w-full pb-20 sm:pb-24 lg:pb-28"
        >
          <Container className="!max-w-[1180px] !px-6">
            <StaggerGroup className="grid grid-cols-1 gap-x-8 gap-y-10 border-y border-border/80 py-10 sm:grid-cols-2 sm:py-12 lg:grid-cols-12 lg:items-start lg:gap-y-0">
              {stats.map((stat) => (
                <StaggerItem key={stat.label} className={stat.span}>
                  <div className="h-full lg:pr-6">
                    <p className="font-serif text-[44px] leading-none font-normal tracking-tight text-forest sm:text-[50px]">
                      <AboutStatValue
                        value={stat.value}
                        decimals={"decimals" in stat ? stat.decimals : 0}
                      />
                      {stat.suffix}
                    </p>
                    <p className="mt-4 font-sans text-[11.5px] font-semibold tracking-[0.14em] text-forest uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-2 max-w-[280px] font-sans text-[14.5px] leading-[1.65] text-text/75">
                      {stat.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Container>
        </section>

        {/* Local host values */}
        <section
          aria-labelledby="local-host-heading"
          className="w-full pb-20 sm:pb-28"
        >
          <Container className="!max-w-[1180px] !px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                    The local-host difference
                  </p>
                  <h2
                    id="local-host-heading"
                    className="mt-4 font-serif text-[36px] leading-[1.1] font-normal tracking-tight text-forest sm:text-[44px] lg:text-[50px]"
                  >
                    What traveling with a local host actually feels like
                  </h2>
                  <p className="mt-5 max-w-[360px] font-sans text-[16px] leading-[1.75] text-text/75 sm:text-[17px]">
                    The difference between hiring a taxi and traveling with
                    someone who calls the island home shows up in small, quiet
                    moments along the road.
                  </p>
                </div>
              </Reveal>

              <StaggerGroup className="lg:col-span-8 lg:pt-2">
                {values.map((item) => (
                  <StaggerItem key={item.number}>
                    <article className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 border-t border-border/80 py-7 sm:gap-x-8 sm:py-8">
                      <p className="pt-1 font-serif text-[22px] leading-none text-[#E8832A] italic sm:text-[24px]">
                        {item.number}
                      </p>
                      <div>
                        <h3 className="font-serif text-[24px] leading-[1.2] font-normal text-forest sm:text-[28px]">
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-[640px] font-sans text-[15px] leading-[1.75] text-text/75 sm:text-[16px]">
                          {item.body}
                        </p>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
                <div className="border-t border-border/80" aria-hidden="true" />
              </StaggerGroup>
            </div>
          </Container>
        </section>

        {/* Guest photos mosaic */}
        <section
          aria-labelledby="guest-photos-heading"
          className="w-full pb-20 sm:pb-28"
        >
          <Container className="!max-w-[1180px] !px-6">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <div>
                  <p className="font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                    Moments on the road
                  </p>
                  <h2
                    id="guest-photos-heading"
                    className="mt-4 font-serif text-[34px] leading-[1.1] font-normal tracking-tight text-forest sm:text-[42px] lg:text-[48px]"
                  >
                    Moments shared <em>along the way.</em>
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-5">
                <p className="max-w-[480px] font-sans text-[16px] leading-[1.75] text-text/75 sm:text-[17px] lg:ml-auto">
                  A few snapshots from mornings on the rock, tea-country train
                  crossings, and quiet village stops with guests who started as
                  strangers and left as friends.
                </p>
              </Reveal>
            </div>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:auto-rows-[180px] md:gap-5 lg:auto-rows-[210px]">
              {guestPhotoSlots.map(({ index, photo }) => (
                <StaggerItem
                  key={photo?._key || `guest-photo-slot-${index}`}
                  className={photoLayouts[index]}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-border/80 bg-[#ECE7DB] md:aspect-auto md:h-full">
                    {photo?.url ? (
                      <Image
                        src={photo.url}
                        alt={photo.alt || `Guest photo ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 420px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[220px] w-full items-center justify-center px-6 text-center md:min-h-0">
                        <span className="font-sans text-[14px] font-medium tracking-[0.02em] text-forest/55">
                          Guest Photo {index + 1}
                        </span>
                      </div>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Container>
        </section>

        {/* Guide details */}
        <section
          aria-labelledby="guide-details-heading"
          className="w-full pb-16 sm:pb-20"
        >
          <Container className="!max-w-[1180px] !px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-5">
                <Reveal>
                  <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[28px] border border-border/80 bg-[#ECE7DB]">
                    {aboutData?.guideDetails?.imageUrl ? (
                      <Image
                        src={aboutData.guideDetails.imageUrl}
                        alt={
                          aboutData.guideDetails.imageAlt ||
                          "Praneeth, private tourist driver in Sri Lanka"
                        }
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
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
                </Reveal>
              </div>

              <div className="lg:col-span-7 lg:pt-4">
                <Reveal>
                  <p className="font-sans text-[11.5px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                    Practical details
                  </p>
                  <h2
                    id="guide-details-heading"
                    className="mt-4 max-w-[720px] font-serif text-[36px] leading-[1.1] font-normal tracking-tight text-forest sm:text-[44px] lg:text-[50px]"
                  >
                    Licensed, local, and ready <em>wherever you land.</em>
                  </h2>
                </Reveal>

                <Reveal delay={0.08}>
                  <p className="mt-5 max-w-[620px] font-sans text-[16px] leading-[1.75] text-text/75 sm:text-[17px]">
                    Registered with the Sri Lanka Tourism Development Authority
                    as a tourist driver, I handle your transfers, driving and
                    day-to-day logistics in a private, air-conditioned vehicle.
                    At cultural sites, I arrange licensed local guides so the
                    history comes from the right expert.
                  </p>
                </Reveal>

                <Reveal delay={0.14}>
                  <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border/80 pt-8 sm:grid-cols-2 sm:gap-10">
                    <div className="space-y-8">
                      <div>
                        <p className="font-sans text-[11.5px] font-semibold tracking-[0.14em] text-forest uppercase">
                          LICENCE
                        </p>
                        <p className="mt-3 font-sans text-[15.5px] leading-[1.7] text-text/80">
                          {aboutData?.guideDetails?.licence ||
                            "SLTDA Tourist Driver (Driving Only)"}
                        </p>
                      </div>

                      <div>
                        <p className="font-sans text-[11.5px] font-semibold tracking-[0.14em] text-forest uppercase">
                          LANGUAGES
                        </p>
                        <ul className="mt-3 space-y-1.5 font-sans text-[15.5px] leading-[1.7] text-text/80">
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

                    <div>
                      <p className="font-sans text-[11.5px] font-semibold tracking-[0.14em] text-forest uppercase">
                        PICKUPS &amp; DROP-OFFS
                      </p>
                      <ul className="mt-3 space-y-1.5 font-sans text-[15.5px] leading-[1.7] text-text/80">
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
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        <LotusPageBreaker />

        {featuredReview ? <AboutFeaturedReview review={featuredReview} /> : null}

        {/* Final CTA */}
        <section
          aria-labelledby="about-cta-heading"
          className="w-full pt-4 pb-24 sm:pb-32"
        >
          <Container className="!max-w-[1180px] !px-6">
            <div className="mx-auto max-w-[820px] text-center">
              <Reveal>
                <p className="font-handwriting text-[28px] leading-none text-[#E8832A] sm:text-[32px]">
                  Ready when you are
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <h2
                  id="about-cta-heading"
                  className="mt-4 font-serif text-[40px] leading-[1.08] font-normal tracking-tight text-forest sm:text-[52px] lg:text-[60px]"
                >
                  Tell me about the Sri Lanka you want to see.
                </h2>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="mx-auto mt-5 max-w-[560px] font-sans text-[16px] leading-[1.75] text-text/75 sm:text-[17px]">
                  Share your dates, arrival airport, or favorite corners—I’ll
                  reply personally with route ideas and honest timing.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-5 sm:gap-8">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-[#E08A1E] px-7 py-3.5 font-sans text-[14.5px] font-medium text-forest transition-colors hover:bg-[#cf7c15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    Plan Your Tour
                  </a>

                  <a
                    href={`https://wa.me/${CONTACT_PHONE_DISPLAY.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-sans text-[14.5px] font-medium text-forest/80 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <span>Message on WhatsApp</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
