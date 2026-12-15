import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { SanityHeroImage } from "@/components/tours/SanityHeroImage";
import { SectionStack } from "@/components/tours/SectionStack";
import { RelatedTours } from "@/components/tours/detail/RelatedTours";
import { TourGallery } from "@/components/tours/detail/TourGallery";
import { TourFaq } from "@/components/tours/detail/TourFaq";
import { TourIcon, type TourIconName } from "@/components/tours/detail/TourIcon";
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
  getTourLandingRatings,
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

function highlightIcon(text: string): TourIconName {
  const value = text.toLowerCase();
  if (/safari|elephant|wildlife|leopard/.test(value)) return "safari";
  if (/tea/.test(value)) return "tea";
  if (/beach|coast|ocean/.test(value)) return "beach";
  if (/vehicle|chauffeur|pickup|door-to-door/.test(value)) return "drive";
  if (/temple|buddha|buddhist/.test(value)) return "temple";
  if (/hike|rock|mountain|hill/.test(value)) return "hike";
  return "landmark";
}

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
  const [relatedTours, overallRatings, testimonials] = await Promise.all([
    linkedTours.length > 0 ? Promise.resolve(linkedTours) : getOtherTours(slug),
    getTourLandingRatings(),
    getTourTestimonials(),
  ]);
  const hasTourRatings = Boolean(tour.googleReviewRating || tour.tripadvisorReviewRating);
  const reviewRatings = hasTourRatings
    ? {
        google: tour.googleReviewRating,
        tripadvisor: tour.tripadvisorReviewRating,
      }
    : overallRatings;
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
          <div className="relative h-[380px] w-full overflow-hidden bg-forest sm:h-[460px] lg:h-[75vh]">
            <SanityHeroImage
              image={tour.featuredImage}
              priority
              coverMobile
              desktopWidth={2400}
              desktopHeight={1024}
              className="absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent sm:via-black/25"
            />
            <div className="absolute inset-x-0 bottom-0">
              <div className="mx-auto max-w-[1100px] px-5 pb-5 sm:px-8 sm:pb-12">
                <h1 className="max-w-3xl font-[family-name:var(--font-cinzel-decorative)] text-xl leading-[1.15] font-bold text-background sm:text-4xl sm:leading-[1.1] lg:text-[44px]">
                  {tour.title}
                </h1>
                <p
                  className={`mt-1.5 max-w-2xl ${sans} text-xs leading-5 text-background/90 sm:mt-3 sm:text-base sm:leading-6`}
                >
                  {tour.summary}
                </p>
              </div>
            </div>
          </div>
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
                  <ul className="section-content-gap grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {highlights.map(({ title, detail }) => (
                      <li
                        key={title}
                        className="flex flex-col items-center rounded-2xl border border-border bg-white/70 px-3 py-4 text-center shadow-[0_2px_10px_rgba(35,49,40,0.04)]"
                      >
                        <TourIcon
                          name={highlightIcon(`${title} ${detail}`)}
                          className="mb-2 size-5 text-amber"
                        />
                        <h3 className="font-serif text-sm leading-snug font-semibold">{title}</h3>
                        {detail ? (
                          <p className={`mt-1.5 ${sans} text-[11px] leading-4 text-forest/60`}>
                            {detail}
                          </p>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {tour.itinerary?.length > 0 ? (
                <TourItinerary steps={tour.itinerary} duration={tour.duration} />
              ) : null}

              {(tour.included?.length || tour.notIncluded?.length) ? (
                <section aria-labelledby="inclusions-heading" className="rounded-2xl border border-border bg-white/70 p-5 sm:p-6">
                  <h2 id="inclusions-heading" className="font-serif text-2xl leading-tight font-semibold sm:text-[28px]">
                    Good to know
                  </h2>
                  <div className="mt-4 grid gap-6 sm:grid-cols-2">
                    {tour.included?.length ? (
                      <div>
                        <h3 className={`${sans} text-xs font-semibold uppercase tracking-[0.12em] text-forest/60`}>Included</h3>
                        <ul className="mt-3 space-y-2">
                          {tour.included.map((item) => (
                            <li key={item} className={`flex gap-2 ${sans} text-sm leading-6 text-forest/80`}>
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
                        <ul className="mt-3 space-y-2">
                          {tour.notIncluded.map((item) => (
                            <li key={item} className={`flex gap-2 ${sans} text-sm leading-6 text-forest/70`}>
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
            isOverall={!hasTourRatings}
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
