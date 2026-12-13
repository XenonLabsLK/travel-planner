import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { DestinationsBrowser } from "@/components/destinations/DestinationsBrowser";
import { ArchPhotoFrame } from "@/components/ui/ArchPhotoFrame";
import { Container } from "@/components/ui/Container";
import { client } from "@/sanity/client";
import { SITE_URL } from "@/lib/tour-utils";
import { GUIDE_SECTION_QUERY } from "@/sanity/queries/arch";
import {
  getDestinations,
  getDestinationsLandingPage,
  type DestinationImage,
} from "@/sanity/queries/destinations";
import {
  destinationFaqs,
  destinationsPageCopy,
} from "@/data/destinationsPage";

const imageBuilder = createImageUrlBuilder(client);

function getDestinationImageUrl(
  image: DestinationImage | null | undefined,
  width: number,
  height: number,
) {
  if (!image?.asset?._ref) return null;

  return imageBuilder
    .image(image)
    .width(width)
    .height(height)
    .fit("crop")
    .quality(85)
    .url();
}

export async function generateMetadata(): Promise<Metadata> {
  const landingPage = await getDestinationsLandingPage();
  const url = `${SITE_URL}/destinations`;
  const metadata: Metadata = {
    alternates: { canonical: url },
  };
  const title = landingPage?.seo?.title;
  const description = landingPage?.seo?.description;

  if (!title || !description) return metadata;

  const image = getDestinationImageUrl(landingPage?.heroImage, 1200, 630);
  const imageAlt = landingPage?.heroImage?.alt ?? title;

  return {
    ...metadata,
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: image ? [{ url: image, alt: imageAlt }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function DestinationsPage() {
  const [destinations, landingPage, guideSection] = await Promise.all([
    getDestinations(),
    getDestinationsLandingPage(),
    client.fetch<{ portraitUrl: string | null }>(
      GUIDE_SECTION_QUERY,
      {},
      { next: { revalidate: 60 } },
    ),
  ]);
  const faqs = landingPage?.faqs ?? destinationFaqs;
  const heroImageUrl =
    getDestinationImageUrl(landingPage?.heroImage, 900, 1100) ??
    "/images/Destinations/destinations-hero.webp";
  const secondaryHeroImageUrl =
    getDestinationImageUrl(landingPage?.secondaryHeroImage, 500, 500) ??
    "/images/Destinations/ella-highlands.webp";
  const localHostImageUrl =
    guideSection.portraitUrl ?? "/images/Destinations/praneeth-local-host.webp";

  return (
    <>
      <Header />
      <main className="w-full overflow-x-clip bg-background text-forest">
        <section
          aria-labelledby="destinations-hero-heading"
          className="mx-auto max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pb-14 sm:pt-40 lg:px-8 lg:pb-20"
        >
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <div className="max-w-[680px]">
              <h1
                id="destinations-hero-heading"
                className="font-serif text-[clamp(2rem,8.5vw,2.625rem)] leading-[1.04] font-medium tracking-[-0.035em] sm:text-6xl lg:text-[68px]"
              >
                A Journey
                <span className="block">through thousand memories</span>
              </h1>
              <p className="mt-5 max-w-xl font-sans text-base leading-7 text-forest/70 sm:mt-7 sm:text-lg sm:leading-8">
                {destinationsPageCopy.introduction}
              </p>
              <Link
                href="#destinations"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e8951a] px-5 font-sans text-sm font-medium text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:mt-8 sm:min-h-13 sm:px-6 sm:text-base"
              >
                Find your next place <span className="ml-2" aria-hidden="true">↓</span>
              </Link>
              <p className="mt-5 font-handwriting text-xl text-forest sm:mt-6 sm:text-3xl">
                {destinationsPageCopy.handwrittenNote}
              </p>
            </div>

            <div className="relative mx-auto h-[360px] w-full max-w-[510px] sm:h-[500px] lg:h-[530px]">
              <div className="absolute right-2 top-0 h-[88%] w-[76%] overflow-hidden rounded-t-[50%] rounded-b-2xl bg-border">
                <Image
                  src={heroImageUrl}
                  alt={
                    landingPage?.heroImage?.alt ||
                    "Sigiriya Rock rising above the surrounding forest"
                  }
                  fill
                  priority
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 380px, 430px"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-3 left-0 z-10 h-[43%] w-[42%] overflow-hidden rounded-3xl border-[7px] border-background shadow-lg">
                <Image
                  src={secondaryHeroImageUrl}
                  alt={
                    landingPage?.secondaryHeroImage?.alt ||
                    "A passenger train crossing a stone viaduct in the highlands"
                  }
                  fill
                  sizes="(max-width: 640px) 44vw, 200px"
                  className="object-cover"
                />
              </div>
              <p className="absolute left-0 top-full mt-2 w-full whitespace-nowrap text-center font-sans text-[11px] font-medium tracking-[0.12em] text-forest/65">
                {landingPage?.heroCaption ?? "SIGIRIYA & THE HILL COUNTRY"}
              </p>
            </div>
          </div>
        </section>

        <DestinationsBrowser destinations={destinations} />

        <section
          aria-labelledby="local-host-heading"
          className="bg-forest py-12 text-background sm:py-16 lg:py-20"
        >
          <Container className="grid items-center gap-10 md:grid-cols-[minmax(230px,0.7fr)_1.3fr] lg:gap-20">
            <ArchPhotoFrame
              src={localHostImageUrl}
              alt="Praneeth, your local host in Sri Lanka"
              leftCaption="Praneeth"
              rightCaption="LOCAL HOST"
              showTopAccent={false}
              className="max-w-[340px]"
            />
            <div>
              <p className="font-sans text-xs font-medium tracking-[0.12em] text-[#edba6e]">
                {destinationsPageCopy.localHostEyebrow}
              </p>
              <h2
                id="local-host-heading"
                className="mt-4 max-w-2xl font-serif text-3xl leading-tight font-normal sm:text-4xl"
              >
                {destinationsPageCopy.localHostTitle}
              </h2>
              <blockquote className="mt-7 max-w-3xl font-sans text-base leading-7 text-background/90 sm:text-lg sm:leading-8">
                “{destinationsPageCopy.localHostQuote}”
              </blockquote>
              <p className="mt-4 font-handwriting text-2xl text-background sm:text-3xl">
                — Praneeth, Sigiriya
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#edba6e] hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
              >
                Meet your local insider <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </Container>
        </section>

        <section aria-labelledby="faq-heading" className="bg-[#f0ebdf] py-12 sm:py-20">
          <Container className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <h2
                id="faq-heading"
                className="max-w-sm font-sans text-3xl leading-tight font-normal sm:text-4xl"
              >
                Good journeys start with a few questions.
              </h2>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 font-sans text-sm font-medium text-forest hover:text-forest/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              >
                Ask Praneeth <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="divide-y divide-[#d9d8ca]">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  open
                  className="group py-5 first:pt-0"
                >
                  <summary className="cursor-pointer list-none pr-8 font-sans text-base font-medium text-forest marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between gap-5">
                      {faq.question}
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xl text-forest/60 transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl font-sans text-sm leading-6 text-forest/70 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        <section
          id="plan-your-journey"
          className="bg-[#f0ebdf] py-10 sm:py-14"
        >
          <Container className="flex flex-col items-center text-center">
            <p className="font-handwriting text-lg text-amber sm:text-xl">
              {destinationsPageCopy.planningEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-2xl leading-tight font-normal text-forest sm:text-4xl">
              {destinationsPageCopy.planningTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-[520px] font-sans text-sm leading-6 text-forest sm:text-base">
              {destinationsPageCopy.planningCopy}
            </p>
            <Link
              href="/tours"
              className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e8951a] px-8 font-sans text-sm font-medium text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Plan my trip <span className="ml-2" aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
