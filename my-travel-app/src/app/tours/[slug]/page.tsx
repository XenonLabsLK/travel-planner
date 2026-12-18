import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { SanityHeroImage } from "@/components/tours/SanityHeroImage";
import { SectionStack } from "@/components/tours/SectionStack";
import { RelatedTours } from "@/components/tours/detail/RelatedTours";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { MaskLines } from "@/components/motion/primitives";
import { TourGallery } from "@/components/tours/detail/TourGallery";
import { TourFaq } from "@/components/tours/detail/TourFaq";
import { TourItinerary } from "@/components/tours/detail/TourItinerary";
import { MobileBookingBar } from "@/components/tours/detail/MobileBookingBar";
import { TourOverviewCard } from "@/components/tours/detail/TourOverviewCard";
import { TourReviews } from "@/components/tours/detail/TourReviews";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_URL,
  formatPrice,
  splitHighlight,
} from "@/lib/tour-utils";
import {
  getOtherTours,
  getTourBySlug,
  getTourSlugs,
  getTourTestimonials,
} from "@/sanity/queries/tourDetail";
import type { TourSummary } from "@/sanity/queries/tourDetail";

// Route segment config must be a static literal (Next.js cannot statically
// analyze an imported constant). Keep this in sync with REVALIDATE.tourDetail
// in src/config/content-freshness.ts (currently 600s = 10 min).
export const revalidate = 600;

type PageProps = { params: Promise<{ slug: string }> };

// Leaflet (JS + CSS) is heavy and only needed when the map section renders,
// so it gets its own chunk instead of shipping with the tour page.
const TourMap = dynamic(() =>
  import("@/components/tours/detail/TourMap").then((mod) => mod.TourMap),
);
const sans = "font-[family-name:var(--font-dm-sans)]";

export async function generateStaticParams() {
  const slugs = await getTourSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);

  if (!tour) {
    return { title: "Tour not found | Travel with Praneeth", robots: { index: false } };
  }

  const title = tour.seo?.title ?? `${tour.title} | Travel with Praneeth`;
  const description = tour.seo?.description ?? tour.summary;
  const url = `${SITE_URL}/tours/${tour.slug}`;
  const image = tour.featuredImage?.assetData?.url;
  const imageAlt = tour.featuredImage?.alt ?? tour.title;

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

export default async function TourPage({ params }: PageProps) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) notFound();

  const linkedTours = (tour.related ?? []).filter(
    (relatedTour): relatedTour is TourSummary => relatedTour !== null,
  );
  const [relatedTours, testimonials] = await Promise.all([
    linkedTours.length > 0 ? Promise.resolve(linkedTours) : getOtherTours(slug),
    getTourTestimonials(),
  ]);
  // Per-tour ratings only (value + link, no count) — edited on each tour document.
  const reviewRatings = {
    google: tour.googleReviewRating,
    tripadvisor: tour.tripadvisorReviewRating,
  };
  const url = `${SITE_URL}/tours/${tour.slug}`;
  const featuredImageUrl = tour.featuredImage?.assetData?.url;
  const enquiryMessage = `Hello Praneeth,\n\nI'm interested in ${tour.title} (${tour.duration}). Please share availability and details.\n\n${url}`;
  const price = formatPrice(tour.fromPrice, tour.currency);
  const highlights = (tour.highlights ?? []).map(splitHighlight);
  const faqs = tour.faqs ?? [];
  const gallery = (tour.galleryImages ?? []).filter((image) => Boolean(image?.asset));

  const faqSchema = faqs.length > 0
    ? {
        "@type": "FAQPage",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answer,
          },
        })),
      }
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Tours", item: `${SITE_URL}/tours` },
          { "@type": "ListItem", position: 3, name: tour.title, item: url },
        ],
      },
      {
        "@type": "TouristTrip",
        name: tour.title,
        description: tour.summary,
        url,
        ...(featuredImageUrl ? { image: featuredImageUrl } : {}),
        itinerary: {
          "@type": "ItemList",
          numberOfItems: tour.itinerary?.length ?? 0,
          itemListElement: (tour.itinerary ?? []).map((step, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: step.title,
            description: step.description,
          })),
        },
        provider: {
          "@type": "TravelAgency",
          name: "Travel with Praneeth",
          url: SITE_URL,
          telephone: CONTACT_PHONE,
          email: CONTACT_EMAIL,
          address: {
            "@type": "PostalAddress",
            ...CONTACT_ADDRESS,
          },
        },
        ...(price
          ? {
              offers: {
                "@type": "Offer",
                price: tour.fromPrice,
                priceCurrency: tour.currency,
                url,
              },
            }
          : {}),
      },
      ...(faqSchema ? [faqSchema] : []),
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
      <main className="min-w-0 w-full bg-background pb-[calc(4.5rem_+_env(safe-area-inset-bottom))] text-forest lg:pb-0">
        <section>
          <HeroParallax
            media={
              <div className="hero-settle absolute inset-0">
                <SanityHeroImage
                  image={tour.featuredImage}
                  priority
                  coverMobile
                  desktopWidth={1920}
                  desktopHeight={1080}
                  mobileWidth={900}
                  mobileHeight={1500}
                  className="absolute inset-0"
                />
              </div>
            }
          >
            <div className="max-w-3xl">
              <h1 className="font-[family-name:var(--font-cinzel-decorative)] text-[26px] leading-[1.15] font-bold text-background sm:text-5xl sm:leading-[1.08] lg:text-[52px]">
                <MaskLines lines={[tour.title]} />
              </h1>
              <p
                className={`mt-2 max-w-2xl ${sans} text-xs leading-5 text-background/90 sm:mt-4 sm:text-base sm:leading-6`}
              >
                {tour.summary}
              </p>

              <div
                aria-hidden="true"
                className="mt-8 flex flex-col items-start gap-2 text-background/50"
              >
                <span className={`${sans} text-[10px] font-semibold tracking-[0.3em] uppercase`}>
                  Scroll
                </span>
                <span className="hero-scroll-drip h-8 w-px bg-background/25" />
              </div>
            </div>
          </HeroParallax>
        </section>

        <SectionStack className="pt-[var(--section-gap)] pb-[var(--section-gap)]">
          <div className="mx-auto grid w-full max-w-[1180px] gap-[var(--section-gap)] px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            <div className="flex min-w-0 flex-col gap-[var(--section-gap)]">
              {highlights.length > 0 ? (
                <section aria-labelledby="special-heading">
                  <h2
                    id="special-heading"
                    className="font-serif text-2xl leading-tight font-semibold sm:text-[28px]"
                  >
                    What Makes This Tour Special?
                  </h2>
                  <ul className="section-content-gap grid gap-x-10 gap-y-0 sm:grid-cols-2">
                    {highlights.map(({ title, detail }, index) => (
                      <li
                        key={title}
                        className="group border-b border-border/70 py-5 [&:nth-child(-n+2)]:pt-0"
                      >
                        <div className="flex items-start gap-4">
                          <span
                            aria-hidden="true"
                            className={`${sans} mt-1 w-6 shrink-0 text-right text-[11px] font-semibold tabular-nums text-amber`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-serif text-lg leading-snug font-semibold text-forest transition-colors group-hover:text-amber sm:text-xl">
                              {title}
                            </h3>
                            {detail ? (
                              <p
                                className={`mt-1.5 ${sans} text-[13px] leading-5 text-forest/60`}
                              >
                                {detail}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {tour.itinerary?.length > 0 ? (
                <TourItinerary steps={tour.itinerary} duration={tour.duration} />
              ) : null}

              {(tour.included?.length || tour.notIncluded?.length) ? (
                <section aria-labelledby="inclusions-heading">
                  <h2 id="inclusions-heading" className="font-serif text-2xl leading-tight font-semibold sm:text-[28px]">
                    Good to know
                  </h2>
                  <div className="section-content-gap grid gap-8 sm:grid-cols-2">
                    {tour.included?.length ? (
                      <div>
                        <h3 className={`${sans} text-xs font-semibold uppercase tracking-[0.12em] text-forest/60`}>Included</h3>
                        <ul className="mt-3 border-t border-border/60">
                          {tour.included.map((item) => (
                            <li key={item} className={`${sans} flex items-start gap-2.5 border-b border-border/60 py-2.5 text-sm leading-6 text-forest/80`}>
                              <span aria-hidden="true" className="mt-0.5 text-amber">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {tour.notIncluded?.length ? (
                      <div>
                        <h3 className={`${sans} text-xs font-semibold uppercase tracking-[0.12em] text-forest/60`}>Not included</h3>
                        <ul className="mt-3 border-t border-border/60">
                          {tour.notIncluded.map((item) => (
                            <li key={item} className={`${sans} flex items-start gap-2.5 border-b border-border/60 py-2.5 text-sm leading-6 text-forest/60`}>
                              <span aria-hidden="true" className="mt-0.5 text-forest/35">–</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </section>
              ) : null}

              {tour.destinations?.length ? (
                <section aria-labelledby="destinations-heading">
                  <h2 id="destinations-heading" className="font-serif text-2xl leading-tight font-semibold sm:text-[28px]">
                    Places on this route
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tour.destinations.map((d) => (
                      <a
                        key={d.slug}
                        href={`/destinations/${d.slug}`}
                        className={`${sans} inline-flex items-center rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-forest transition-colors hover:border-amber hover:text-amber`}
                      >
                        {d.title}
                      </a>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            <aside className="lg:sticky lg:top-[76px] lg:self-start">
              <TourOverviewCard
                duration={tour.duration}
                groupSize={tour.groupSize}
                pickupRegion={tour.pickupRegion}
                fromPrice={tour.fromPrice}
                currency={tour.currency}
                tourTitle={tour.title}
                enquiryMessage={enquiryMessage}
              />
              <TourMap locationLabel={tour.locationLabel} />
            </aside>
          </div>

          <TourGallery images={gallery} />
          <LotusPageBreaker bare />
          <TourFaq faqs={faqs} />
          <TourReviews
            google={reviewRatings?.google}
            tripadvisor={reviewRatings?.tripadvisor}
            testimonials={testimonials}
          />
          <RelatedTours tours={relatedTours} />
        </SectionStack>

        <MobileBookingBar
          price={price}
          tourTitle={tour.title}
          enquiryMessage={enquiryMessage}
        />
      </main>

      <Footer />
    </>
  );
}
