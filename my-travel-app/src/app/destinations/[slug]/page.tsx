import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createImageUrlBuilder } from "@sanity/image-url";
import { DestinationLandmarkGallery } from "@/components/destinations/DestinationLandmarkGallery";
import {
  DESTINATION_TILE_ROW_CLASS,
  DestinationTileLink,
} from "@/components/destinations/DestinationTileLink";
import { DestinationTourLinks } from "@/components/destinations/DestinationTourLinks";
import { resolveBlogImage } from "@/lib/blog-images";
import { getBlogPostsForDestination } from "@/sanity/queries/blog";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { ArchPhotoFrame } from "@/components/ui/ArchPhotoFrame";
import { SITE_NAME, SITE_URL } from "@/lib/tour-utils";
import { client } from "@/sanity/client";
import {
  getDestinationBySlug,
  getDestinationSlugs,
  getToursForDestination,
  type DestinationImage,
} from "@/sanity/queries/destinations";

// Route segment config must be a static literal (Next.js cannot statically
// analyze an imported constant). Keep this in sync with REVALIDATE.destination
// in src/config/content-freshness.ts (currently 1800s = 30 min).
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
      title: "Destination not found | Travel with Praneeth",
      robots: { index: false },
    };
  }

  const title = destination.seoTitle ?? `${destination.title} | ${SITE_NAME}`;
  const description = destination.seoDescription ?? destination.summary;
  const url = `${SITE_URL}/destinations/${destination.slug}`;
  const image =
    getDestinationImageUrl(destination.image, 1200, 630) ??
    "/images/Homepage/Hero/sigiriya.webp";
  const imageAlt = destination.image?.alt ?? destination.title;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: SITE_NAME,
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
  const toursForDestination = await getToursForDestination(destination._id).catch(
    () => [] as Awaited<ReturnType<typeof getToursForDestination>>,
  );
  const blogPostsForDestination = await getBlogPostsForDestination(
    destination._id,
  ).catch(() => []);

  const destinationUrl = `${SITE_URL}/destinations/${destination.slug}`;
  const heroImageUrl = getDestinationImageUrl(destination.image, 2200, 1100);
  const mobileHeroImageUrl = getDestinationImageUrl(destination.image, 900, 760);
  const activitiesFeatureImageUrl = getDestinationImageUrl(
    destination.activitiesFeatureImage,
    900,
    1100,
  );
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
          className="relative flex h-[380px] items-end overflow-hidden bg-forest sm:h-[460px] lg:h-[75svh]"
        >
          {heroImageUrl ? (
            <picture className="absolute inset-0 block size-full">
              <source media="(min-width: 640px)" srcSet={heroImageUrl} />
              <img
                src={mobileHeroImageUrl ?? heroImageUrl}
                alt={destination.image?.alt ?? destination.title}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </picture>
          ) : null}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent sm:bg-[linear-gradient(180deg,rgba(22,31,25,0.28)_0%,rgba(22,31,25,0.12)_40%,rgba(20,28,23,0.86)_100%)]"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1213px] px-5 pb-5 text-background sm:px-8 sm:pb-16 lg:pb-20">
            <p className="flex items-center gap-1.5 font-[family-name:var(--font-dm-sans)] text-xs font-medium tracking-wide text-background/85 sm:gap-2 sm:text-base">
              <svg
                aria-hidden="true"
                className="size-3.5 shrink-0 sm:size-4"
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
              {destination.primaryRegion ?? destination.region}
            </p>
            <h1
              id="destination-heading"
              className="mt-1.5 max-w-3xl font-[family-name:var(--font-cinzel-decorative)] text-xl leading-[1.15] font-bold sm:mt-2 sm:text-4xl sm:leading-[1.1] lg:text-[56px]"
            >
              {destination.heroHeadline ?? destination.title}
            </h1>
            <p className="mt-1.5 max-w-[740px] font-[family-name:var(--font-dm-sans)] text-xs leading-5 text-background/90 sm:mt-4 sm:text-lg sm:leading-7 lg:text-[20px] lg:leading-[1.5]">
              {destination.summary}
            </p>
          </div>
        </section>

        <div id="explore" className="scroll-mt-20">
          <div className="mx-auto max-w-[1213px] px-5 sm:px-8">
            <section className="pt-14 pb-8 sm:pt-20 sm:pb-8">
              <p className="max-w-[900px] font-sans text-lg leading-8 text-forest/80">
                {detailIntro}
              </p>

              {destination.activities?.length ? (
                <section aria-labelledby="activities-heading" className="mt-14 sm:mt-16">
                  <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.85fr)_minmax(300px,1fr)] md:items-center md:gap-5">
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
                      <figure className="mt-6 w-full md:mt-0">
                        <ArchPhotoFrame
                          src={activitiesFeatureImageUrl}
                          alt={
                            destination.activitiesFeatureImage?.alt ??
                            destination.title
                          }
                          caption={destination.activitiesImageCaption ?? undefined}
                          showTopAccent={false}
                          className="max-w-[360px]"
                        />
                      </figure>
                    ) : null}
                  </div>
                </section>
              ) : null}
            </section>

            <div
              aria-hidden="true"
              className="relative mx-auto my-3 aspect-[640/48] w-full max-w-[640px]"
            >
              <span className="absolute left-[3.125%] right-[55.9375%] top-[55.8%] h-px bg-forest/20" />
              <Image
                src="/images/sigiriya-rock-divider.svg"
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 640px"
                className="object-contain"
              />
              <span className="absolute left-[55.9375%] right-[3.125%] top-[55.8%] h-px bg-forest/20" />
            </div>

            {(destination.quickFacts?.length || destination.localAdvice?.length) ? (
              <section
                aria-label="Visitor information"
                className="relative grid gap-12 pt-5 pb-4 sm:pt-8 sm:pb-5 md:grid-cols-2 md:gap-14"
              >
                {destination.quickFacts?.length && destination.localAdvice?.length ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-1/2 top-5 hidden w-px -translate-x-1/2 bg-forest/15 sm:bottom-5 sm:top-8 md:block"
                  />
                ) : null}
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

                <aside>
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
              <p className="mt-2 mb-4 py-2 text-left font-handwriting text-[23px] leading-relaxed text-[#9a5b00] sm:mb-6">
                {destination.itineraryTip}
              </p>
            ) : null}

            {landmarks.length ? (
              <DestinationLandmarkGallery landmarks={landmarks} />
            ) : null}

            <DestinationTourLinks
              tours={toursForDestination}
              destinationTitle={destination.title}
            />

            {blogPostsForDestination.length ? (
              <section
                aria-labelledby="destination-blog-heading"
                className="mt-12 sm:mt-16"
              >
                <h2
                  id="destination-blog-heading"
                  className="font-serif text-[22px] font-normal leading-tight sm:text-[26px]"
                >
                  From the blog
                </h2>
                <ul className={DESTINATION_TILE_ROW_CLASS}>
                  {blogPostsForDestination.slice(0, 3).map((post) => (
                    <DestinationTileLink
                      key={post._id}
                      href={`/blog/${post.slug}`}
                      title={post.title}
                      image={resolveBlogImage({
                        heroImage: post.heroImage,
                        relatedDestinationImage:
                          post.relatedDestination?.image,
                      })}
                    />
                  ))}
                </ul>
              </section>
            ) : null}

          </div>

          <section
            aria-labelledby="destination-cta-heading"
            className="border-b border-forest/20 px-5 pt-12 pb-10 text-center sm:px-8 sm:pt-[72px]"
          >
            <div className="mx-auto max-w-[640px]">
              {destination.closingQuote ? (
                <p className="font-handwriting text-xl leading-7 text-[#9a5b00] sm:text-2xl sm:leading-8">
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
                href="/contact"
                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-amber px-6 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                Contact Praneeth
              </Link>
            </div>
            {destination.previousDestination?.slug || destination.nextDestination?.slug ? (
              <nav
                aria-label="Destination navigation"
                className="mx-auto mt-10 grid w-full max-w-[920px] grid-cols-2 gap-3 sm:gap-5"
              >
                {destination.previousDestination?.slug ? (
                  <Link
                    href={`/destinations/${destination.previousDestination.slug}`}
                    className="group flex min-w-0 items-center gap-1.5 py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-[#9a5b00] transition-all duration-300 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M19 12H5" />
                        <path d="m12 19-7-7 7-7" />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-normal uppercase tracking-[0.14em] text-forest/60">
                        Previous
                      </span>
                      <span className="line-clamp-1 font-serif text-sm font-normal leading-snug text-forest">
                        {destination.previousDestination.title}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
                {destination.nextDestination?.slug ? (
                  <Link
                    href={`/destinations/${destination.nextDestination.slug}`}
                    className="group flex min-w-0 flex-row-reverse items-center gap-1.5 py-1 text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-[#9a5b00] transition-all duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-normal uppercase tracking-[0.14em] text-forest/60">
                        Next
                      </span>
                      <span className="line-clamp-1 font-serif text-sm font-normal leading-snug text-forest">
                        {destination.nextDestination.title}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
              </nav>
            ) : null}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
