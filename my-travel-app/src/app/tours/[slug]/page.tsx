import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { RelatedTours } from "@/components/tours/detail/RelatedTours";
import { TourGallery } from "@/components/tours/detail/TourGallery";
import { TourFaq } from "@/components/tours/detail/TourFaq";
import { TourIcon, type TourIconName } from "@/components/tours/detail/TourIcon";
import { TourItinerary } from "@/components/tours/detail/TourItinerary";
import {
  CtaLink,
  TourMap,
  TourOverviewCard,
} from "@/components/tours/detail/TourOverviewCard";
import { TourReviews } from "@/components/tours/detail/TourReviews";
import { formatPrice, SITE_URL, splitHighlight, whatsappLink } from "@/lib/tour-utils";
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
    return { title: "Tour not found | Praneeth Tours", robots: { index: false } };
  }

  const title = tour.seo?.title ?? `${tour.title} | Praneeth Tours`;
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
  const emailSubject = encodeURIComponent(`Tour enquiry: ${tour.title}`);
  const emailBody = encodeURIComponent(
    `Hello Praneeth,\n\nI'm interested in ${tour.title} (${tour.duration}). Please share availability and details.\n\n${url}`,
  );
  const emailHref = `mailto:info@praneethtours.com?subject=${emailSubject}&body=${emailBody}`;
  const bookHref =
    whatsappLink(`Hi Praneeth, I'd like to book "${tour.title}". ${url}`) ?? emailHref;
  const enquireHref = emailHref;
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
        provider: {
          "@type": "TravelAgency",
          name: "Praneeth Tours",
          url: SITE_URL,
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
      <main className="min-w-0 w-full bg-background pb-20 text-forest lg:pb-0">
        <section>
          <div className="relative h-[380px] w-full overflow-hidden bg-forest sm:h-[460px] lg:h-[540px]">
            {tour.featuredImage ? (
              <SanityImageFrame
                image={tour.featuredImage}
                width={2000}
                height={760}
                sizes="100vw"
                priority
                className="absolute inset-0"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_15%,rgba(245,158,11,0.22),transparent_35%),linear-gradient(135deg,#233128,#415746)]"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0">
              <div className="mx-auto max-w-[1100px] px-5 pb-8 sm:px-8 sm:pb-12">
                <h1 className="max-w-3xl font-[family-name:var(--font-cinzel-decorative)] text-3xl leading-[1.1] font-bold text-background sm:text-4xl lg:text-[44px]">
                  {tour.title}
                </h1>
                <p className={`mt-3 max-w-2xl ${sans} text-sm leading-6 text-background/90 sm:text-base`}>
                  {tour.summary}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12 lg:py-16">
          <div className="min-w-0">
            {highlights.length > 0 ? (
              <section aria-labelledby="special-heading" className="mt-2.5">
                <h2
                  id="special-heading"
                  className="font-serif text-2xl leading-tight font-semibold sm:text-[28px]"
                >
                  What Makes This Tour Special?
                </h2>
                <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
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
              <div className="mt-12 lg:mt-14 lg:pl-4">
                <TourItinerary steps={tour.itinerary} duration={tour.duration} />
              </div>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-[76px] lg:self-start">
            <TourOverviewCard
              duration={tour.duration}
              groupSize={tour.groupSize}
              pickupRegion={tour.pickupRegion}
              fromPrice={tour.fromPrice}
              currency={tour.currency}
              bookHref={bookHref}
              enquireHref={enquireHref}
            />
            <TourMap locationLabel={tour.locationLabel} />
          </aside>
        </div>

        <div className="flex flex-col gap-16 pb-12 sm:gap-20 sm:pb-16">
          <TourGallery images={gallery} />
          <LotusPageBreaker className="my-0 py-2 sm:py-3" />
          <div className="-mt-2.5">
            <TourFaq faqs={faqs} />
          </div>
          <div className="-mt-2.5">
            <TourReviews
              google={reviewRatings?.google}
              tripadvisor={reviewRatings?.tripadvisor}
              isOverall={!hasTourRatings}
              testimonials={testimonials}
            />
          </div>
          <div className="-mt-10 sm:-mt-12">
            <RelatedTours tours={relatedTours} />
          </div>
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-border bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
        <p className="min-w-0 leading-tight">
          {price ? (
            <>
              <span className={`block ${sans} text-[10px] font-medium uppercase tracking-[0.1em] text-forest/55`}>
                From
              </span>
              <span className="font-serif text-xl font-semibold">{price}</span>
              <span className={`ml-1 ${sans} text-xs text-forest/60`}>per person</span>
            </>
          ) : (
            <span className="font-serif text-xl font-semibold">Price on request</span>
          )}
        </p>
        <CtaLink
          href={price ? bookHref : enquireHref}
          className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-amber px-6 whitespace-nowrap ${sans} text-sm font-semibold text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
        >
          <TourIcon name={price ? "calendar" : "beach"} />
          {price ? "Book This Tour" : "Enquire Now"}
        </CtaLink>
      </div>

      <Footer />
    </>
  );
}
