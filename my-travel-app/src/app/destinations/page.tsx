import type { Metadata } from "next";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { DestinationsBrowser } from "@/components/destinations/DestinationsBrowser";
import { DestinationsHero } from "@/components/destinations/DestinationsHero";
import { TourFaq } from "@/components/tours/detail/TourFaq";
import { ArchPhotoFrame } from "@/components/ui/ArchPhotoFrame";
import { Container } from "@/components/ui/Container";
import {
  Reveal,
  Reveal3D,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";
import { client } from "@/sanity/client";
import { SITE_URL } from "@/lib/tour-utils";
import { GUIDE_SECTION_QUERY } from "@/sanity/queries/arch";
import {
  getDestinations,
  getDestinationsLandingPage,
  type DestinationImage,
} from "@/sanity/queries/destinations";
import { destinationsPageCopy } from "@/data/destinationsPage";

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
    .auto("format")
    .quality(85)
    .url();
}

export async function generateMetadata(): Promise<Metadata> {
  const landingPage = await getDestinationsLandingPage();
  const url = `${SITE_URL}/destinations`;
  const title = landingPage?.seo?.title;
  const description = landingPage?.seo?.description;

  if (!title || !description) {
    return { alternates: { canonical: url } };
  }

  const image = getDestinationImageUrl(
    landingPage?.heroBackgroundImage ?? landingPage?.heroImage,
    1200,
    630,
  );
  const imageAlt =
    landingPage?.heroBackgroundImage?.alt ??
    landingPage?.heroImage?.alt ??
    title;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Travel with Praneeth",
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
  const faqs = landingPage?.faqs ?? [];
  const heroBackgroundImageUrl = getDestinationImageUrl(
    landingPage?.heroBackgroundImage,
    1920,
    1080,
  );
  const heroImageUrl = getDestinationImageUrl(landingPage?.heroImage, 900, 1100);
  const secondaryHeroImageUrl = getDestinationImageUrl(
    landingPage?.secondaryHeroImage,
    500,
    500,
  );
  const localHostImageUrl = guideSection?.portraitUrl ?? null;

  return (
    <>
      <Header />
      <main className="w-full overflow-x-clip bg-background text-forest">
        <DestinationsHero
          backgroundImageUrl={heroBackgroundImageUrl}
          heroImageUrl={heroImageUrl}
          secondaryHeroImageUrl={secondaryHeroImageUrl}
          heroImageAlt={landingPage?.heroImage?.alt ?? ""}
          secondaryHeroImageAlt={landingPage?.secondaryHeroImage?.alt ?? ""}
          title={destinationsPageCopy.title}
          introduction={destinationsPageCopy.introduction}
        />

        <DestinationsBrowser destinations={destinations} />

        <section
          aria-labelledby="local-host-heading"
          className="bg-forest py-12 text-background sm:py-16 lg:py-20"
        >
          <Container className="grid items-center gap-10 md:grid-cols-[minmax(230px,0.7fr)_1.3fr] lg:gap-20">
            {localHostImageUrl ? (
              <Reveal3D className="mx-auto w-full max-w-[340px]">
                <ArchPhotoFrame
                  src={localHostImageUrl}
                  alt="Praneeth, your local host in Sri Lanka"
                  leftCaption="Praneeth"
                  rightCaption="LOCAL HOST"
                  showTopAccent={false}
                  className="max-w-[340px]"
                />
              </Reveal3D>
            ) : null}
            <StaggerGroup>
              <StaggerItem>
                <p className="font-sans text-xs font-medium tracking-[0.12em] text-[#edba6e]">
                  {destinationsPageCopy.localHostEyebrow}
                </p>
              </StaggerItem>
              <StaggerItem>
                <h2
                  id="local-host-heading"
                  className="mt-4 max-w-2xl font-serif text-3xl leading-tight font-normal sm:text-4xl"
                >
                  {destinationsPageCopy.localHostTitle}
                </h2>
              </StaggerItem>
              <StaggerItem>
                <blockquote className="mt-7 max-w-3xl font-sans text-base leading-7 text-background/90 sm:text-lg sm:leading-8">
                  “{destinationsPageCopy.localHostQuote}”
                </blockquote>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-4 font-handwriting text-2xl text-background sm:text-3xl">
                  — Praneeth, Sigiriya
                </p>
              </StaggerItem>
              <StaggerItem>
                <Link
                  href="/about"
                  className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#edba6e] transition-colors hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
                >
                  Meet your local insider <span aria-hidden="true">↗</span>
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </Container>
        </section>

        <Reveal className="bg-[#f0ebdf] pt-12 pb-6 sm:pt-20 sm:pb-10">
          <TourFaq faqs={faqs} />
        </Reveal>

        <section
          id="plan-your-journey"
          className="bg-[#f0ebdf] py-10 sm:py-14"
        >
          <Container className="flex flex-col items-center text-center">
            <StaggerGroup className="flex w-full flex-col items-center text-center">
              <StaggerItem>
                <p className="font-handwriting text-lg text-amber sm:text-xl">
                  {destinationsPageCopy.planningEyebrow}
                </p>
              </StaggerItem>
              <StaggerItem>
                <h2 className="mt-2 font-serif text-2xl leading-tight font-normal text-forest sm:text-4xl">
                  {destinationsPageCopy.planningTitle}
                </h2>
              </StaggerItem>
              <StaggerItem>
                <p className="mx-auto mt-2 max-w-[520px] font-sans text-sm leading-6 text-forest sm:text-base">
                  {destinationsPageCopy.planningCopy}
                </p>
              </StaggerItem>
              <StaggerItem>
                <Link
                  href="/tours"
                  className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e8951a] px-8 font-sans text-sm font-medium text-forest transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  Plan my trip <span className="ml-2" aria-hidden="true">↗</span>
                </Link>
              </StaggerItem>
            </StaggerGroup>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
