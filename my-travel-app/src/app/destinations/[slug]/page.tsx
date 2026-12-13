import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createImageUrlBuilder } from "@sanity/image-url";
import { DestinationLandmarkGallery } from "@/components/destinations/DestinationLandmarkGallery";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { SITE_URL } from "@/lib/tour-utils";
import { client } from "@/sanity/client";
import {
  getDestinationBySlug,
  getDestinationSlugs,
  type DestinationImage,
} from "@/sanity/queries/destinations";

export const revalidate = 1800;

type PageProps = { params: Promise<{ slug: string }> };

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

export async function generateStaticParams() {
  const slugs = await getDestinationSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Destination not found | Praneeth Tours",
      robots: { index: false },
    };
  }

  const title = destination.seoTitle ?? `${destination.title} | Praneeth Tours`;
  const description = destination.seoDescription ?? destination.summary;
  const url = `${SITE_URL}/destinations/${destination.slug}`;
  const image = getDestinationImageUrl(destination.heroImage, 1200, 630);
  const imageAlt = destination.heroImage?.alt ?? destination.title;

  return {
    title,
    description,
    alternates: { canonical: url },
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

export default async function DestinationPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) notFound();

  const destinationUrl = `${SITE_URL}/destinations/${destination.slug}`;
  const destinationShortName = destination.title.split(" & ")[0];
  const heroImageUrl = getDestinationImageUrl(destination.heroImage, 2200, 1100);
  const activitiesFeatureImageUrl = getDestinationImageUrl(
    destination.activitiesFeatureImage,
    900,
    1100,
  );
  const ctaHref = destination.closingCtaTour?.slug
    ? `/tours/${destination.closingCtaTour.slug}`
    : "/tours";
  const landmarks = (destination.landmarks ?? []).map((landmark) => ({
    id: landmark._key,
    title: landmark.title,
    description: landmark.description,
    imageUrl: getDestinationImageUrl(landmark.image, 1400, 900),
    alt: landmark.image?.alt ?? landmark.title,
  }));
  const detailIntro = (destination.detailDescription ?? destination.summary)
    .trim()
    .replace(/^[“"'‘]|[”"'’]$/g, "")
    .trim();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Destinations",
            item: `${SITE_URL}/destinations`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: destination.title,
            item: destinationUrl,
          },
        ],
      },
      {
        "@type": "TouristDestination",
        name: destination.title,
        description: detailIntro,
        url: destinationUrl,
        image: heroImageUrl ?? undefined,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="w-full overflow-x-clip bg-background text-forest">
        <section
          aria-labelledby="destination-heading"
          className="relative flex min-h-[680px] items-end overflow-hidden bg-forest lg:min-h-[min(100svh,984px)]"
        >
          {heroImageUrl ? (
            <Image
              src={heroImageUrl}
              alt={destination.heroImage?.alt ?? destination.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : null}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,31,25,0.2)_0%,rgba(22,31,25,0.08)_38%,rgba(20,28,23,0.78)_100%)]"
          />
          <div className="relative z-10 mx-auto w-[calc(100%-2.5rem)] pb-12 text-background sm:w-[calc(100%-4rem)] sm:pb-16 lg:w-[62%] lg:max-w-[1186px] lg:pb-20">
            <p className="flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-background/85 sm:text-base">
              <svg
                aria-hidden="true"
                className="size-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {destination.title}
            </p>
            <h1
              id="destination-heading"
              className="mt-2 max-w-3xl font-serif text-4xl leading-[1.06] font-normal italic sm:text-6xl lg:text-[64px]"
              style={{ fontVariationSettings: '"opsz" 10' }}
            >
              {destination.heroHeadline ?? destination.title}
            </h1>
            <p className="mt-4 max-w-[740px] font-sans text-base leading-6 text-background/90 sm:text-lg sm:leading-7 lg:text-[20px] lg:leading-[1.5]">
              {destination.summary}
            </p>
            <Link
              href="#explore"
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e8951a] px-6 font-sans text-sm font-semibold text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
            >
              Explore Destination <span className="ml-2" aria-hidden="true">↓</span>
            </Link>
          </div>
          {destination.coordinates || destination.heritageLabel ? (
            <p className="absolute right-[7.5%] bottom-7 z-10 max-w-[85%] text-right font-sans text-[9px] uppercase tracking-[0.1em] text-background/80 sm:text-xs lg:text-sm">
                {[destination.coordinates, destination.heritageLabel]
                  .filter(Boolean)
                  .join(" · ")}
            </p>
          ) : null}
        </section>

        <div id="explore" className="scroll-mt-20">
          <div className="mx-auto max-w-[1213px] px-5 sm:px-8">
            <section className="py-14 sm:py-20">
              <p className="max-w-[900px] font-sans text-lg leading-8 text-forest/80">
                {detailIntro}
              </p>

              {destination.activities?.length ? (
                <section aria-labelledby="activities-heading" className="mt-14 sm:mt-16">
                  <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.85fr)_minmax(300px,1fr)] md:gap-5">
                    <div>
                      <div className="flex items-center gap-6">
                        <h2
                          id="activities-heading"
                          className="shrink-0 font-serif text-3xl font-normal sm:text-[34px]"
                        >
                          Top Activities
                        </h2>
                        <span aria-hidden="true" className="h-px w-44 bg-[#e8951a]" />
                      </div>

                      <ol className="mt-4 divide-y divide-forest/15 border-y border-forest/15">
                        {destination.activities.map((activity, index) => (
                          <li
                            key={activity._key}
                            className="grid gap-x-4 py-5 sm:grid-cols-[24px_1fr]"
                          >
                            <span className="font-serif text-lg italic text-[#9a5b00]">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h3 className="font-serif text-lg leading-7 sm:text-xl">
                                {activity.title}
                              </h3>
                              <p className="mt-1.5 font-sans text-sm leading-6 text-forest/75 sm:text-base">
                                {activity.description}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {activitiesFeatureImageUrl ? (
                      <figure className="mt-6 w-full">
                        <div className="relative aspect-[0.82] overflow-hidden rounded-t-[50%] rounded-b-lg bg-[#efeade] shadow-[0_24px_48px_-24px_rgba(35,49,40,0.22)]">
                          <Image
                            src={activitiesFeatureImageUrl}
                            alt={destination.activitiesFeatureImage?.alt ?? destination.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 400px"
                            className="object-cover"
                          />
                        </div>
                        {destination.activitiesImageCaption ? (
                          <figcaption className="mt-6 text-center font-sans text-[11px] uppercase tracking-[0.12em] text-forest/65">
                            {destination.activitiesImageCaption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ) : null}
                  </div>
                </section>
              ) : null}
            </section>

            <div
              aria-hidden="true"
              className="mx-auto my-5 flex w-[52.8%] min-w-[180px] max-w-[640px] justify-center sm:my-7"
            >
              <Image
                src="/images/sigiriya-rock-divider.svg"
                alt=""
                width={640}
                height={48}
                sizes="(max-width: 640px) 100vw, 640px"
                className="h-auto w-full"
              />
            </div>

            {(destination.quickFacts?.length || destination.localAdvice?.length) ? (
              <section
                aria-label="Visitor information"
                className="grid gap-12 border-b border-forest/15 pt-5 pb-8 sm:pt-8 sm:pb-10 md:grid-cols-2 md:gap-14"
              >
                {destination.quickFacts?.length ? (
                  <div>
                    <p className="font-sans text-xs font-semibold tracking-[0.13em] text-[#9a5b00]">
                      AT A GLANCE
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-normal sm:text-[34px]">
                      Quick Facts
                    </h2>
                    <dl className="mt-7">
                      {destination.quickFacts.map((fact) => (
                        <div
                          key={fact._key}
                          className="grid grid-cols-[minmax(90px,0.8fr)_minmax(0,1.2fr)] gap-4 border-t border-forest/10 py-4 last:border-b"
                        >
                          <dt className="font-sans text-sm font-medium text-forest/65 sm:text-base">
                            {fact.label}
                          </dt>
                          <dd className="text-right font-sans text-sm font-medium leading-6 sm:text-base">
                            {fact.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}

                <aside className="lg:border-l lg:border-forest/15 lg:pl-12">
                  <p className="font-sans text-xs font-semibold tracking-[0.13em] text-[#9a5b00]">
                    LOCAL ADVICE
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal sm:text-[34px]">
                    Good to Know
                  </h2>
                  {destination.localAdvice?.length ? (
                    <dl className="mt-7">
                      {destination.localAdvice.map((advice) => (
                        <div
                          key={advice._key}
                          className="grid gap-2 border-t border-forest/10 py-4 sm:grid-cols-[minmax(130px,0.8fr)_minmax(0,1.2fr)] sm:gap-4"
                        >
                          <dt className="font-sans text-sm font-medium sm:text-base">
                            {advice.label}
                          </dt>
                          <dd className="font-sans text-sm leading-6 text-forest/75 sm:text-right sm:text-base">
                            {advice.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </aside>
              </section>
            ) : null}

            {destination.itineraryTip ? (
              <p className="mt-2 mb-8 py-2 text-left font-handwriting text-[23px] leading-relaxed text-[#9a5b00]">
                {destination.itineraryTip}
              </p>
            ) : null}

            {landmarks.length ? (
              <DestinationLandmarkGallery landmarks={landmarks} />
            ) : null}

          </div>

          <section
            aria-labelledby="destination-cta-heading"
            className="border-b border-forest/20 px-5 pt-12 pb-8 text-center sm:px-8 sm:pt-[72px]"
          >
            <div className="mx-auto max-w-[640px]">
              {destination.closingQuote ? (
                <p className="font-handwriting text-base leading-6 text-[#9a5b00] sm:text-lg">
                  “{destination.closingQuote}”
                </p>
              ) : null}
              <h2
                id="destination-cta-heading"
                className="mx-auto mt-4 max-w-[640px] font-serif text-[30px] leading-[1.08] font-normal sm:text-[34px]"
              >
                {destination.closingTitle ??
                  `Come explore ${destination.title} at first light.`}
              </h2>
              <p className="mx-auto mt-6 max-w-[500px] font-sans text-sm leading-5 text-forest/75 sm:text-[15px] sm:leading-[1.4]">
                {destination.closingDescription ??
                  `Tell me your dates and where you’re staying. I’ll help plan a day in ${destination.title} around your pace.`}
              </p>
              <Link
                href={ctaHref}
                className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#e8951a] px-6 font-sans text-sm font-medium text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                {destination.closingCtaLabel || `Plan Your ${destinationShortName} Day`}
              </Link>
            </div>
            {destination.nextDestination?.slug ? (
              <nav
                aria-label="Destination navigation"
                className="mx-auto mt-2 flex max-w-[760px] items-center justify-between gap-5 text-left"
              >
                <span className="font-serif text-xs text-forest/65 sm:text-sm">
                  Next Destination
                </span>
                <Link
                  href={`/destinations/${destination.nextDestination.slug}`}
                  className="font-serif text-xs text-forest/70 underline decoration-forest/40 underline-offset-2 transition-colors hover:text-forest sm:text-sm"
                >
                  {destination.nextDestination.title} <span aria-hidden="true">→</span>
                </Link>
              </nav>
            ) : null}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
