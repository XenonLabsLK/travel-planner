import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";
import type {
  ReviewRatingData,
  SanityImageValue,
  TourCardData,
} from "@/sanity/queries/tours";

const imageFields = `
  _type,
  asset,
  "assetData": asset->{
    _id,
    url,
    metadata { lqip, dimensions { width, height } }
  },
  hotspot,
  crop
`;

const tourFields = `
  _id,
  "slug": slug.current,
  title,
  summary,
  category,
  interestCategory,
  duration,
  locationLabel,
  distinguishingDetail,
  groupSize,
  pickupRegion,
  fromPrice,
  currency
`;

const summaryFields = `
  ${tourFields},
  "featuredImage": featuredImage{
    ${imageFields},
    "alt": coalesce(alt, ^.featuredImageAlt)
  }
`;

const tourBySlugQuery = `
  *[_type == "tour" && slug.current == $slug][0]{
    ${tourFields},
    highlights,
    included,
    notIncluded,
    "itinerary": itinerary[]{timeOrDay, title, description, icon},
    "faqs": faqs[]{question, answer},
    "featuredImage": featuredImage { ${imageFields}, "alt": coalesce(alt, ^.featuredImageAlt) },
    "galleryImages": galleryImages[]{_key, ${imageFields}, alt},
    "destinations": destinations[]->{"slug": slug.current, title},
    "googleReviewRating": select(
      defined(googleReviewRating.sourceUrl) && defined(googleReviewRating.asOf) =>
        googleReviewRating { value, count, sourceUrl, asOf }
    ),
    "tripadvisorReviewRating": select(
      defined(tripadvisorReviewRating.sourceUrl) && defined(tripadvisorReviewRating.asOf) =>
        tripadvisorReviewRating { value, count, sourceUrl, asOf }
    ),
    seo,
    "related": relatedTours[]->{ ${summaryFields} }
  }
`;

const tourSlugsQuery = `
  *[_type == "tour" && defined(slug.current)].slug.current
`;

const tourLandingRatingsQuery = `
  *[_type == "toursLandingPage" && _id == "toursLandingPage"][0]{
    "google": select(
      defined(googleReviewRating.sourceUrl) && defined(googleReviewRating.asOf) =>
        googleReviewRating { value, count, sourceUrl, asOf }
    ),
    "tripadvisor": select(
      defined(tripadvisorReviewRating.sourceUrl) && defined(tripadvisorReviewRating.asOf) =>
        tripadvisorReviewRating { value, count, sourceUrl, asOf }
    )
  }
`;

const testimonialsQuery = `
  *[_type == "testimonials" && _id == "testimonials"][0]{
    "reviews": reviews[
      showOnWebsite == true &&
      permissionConfirmed == true &&
      defined(quote) &&
      defined(reviewerName) &&
      defined(source) &&
      defined(stars)
    ]{
      _key,
      quote,
      reviewerName,
      source,
      sourceUrl,
      reviewDate,
      experienceDate,
      stars,
      platformVerified
    }[0...3]
  }.reviews
`;

const otherToursQuery = `
  *[_type == "tour" && defined(slug.current) && slug.current != $slug]
    | order(_createdAt asc)[0...3]{${summaryFields}}
`;

export type TourItineraryStep = {
  timeOrDay: string;
  title: string;
  description: string;
  icon?: string | null;
};

export type TourFaq = {
  question: string;
  answer: string;
};

export type TourTestimonial = {
  _key: string;
  quote: string;
  reviewerName: string;
  source: "Google" | "Tripadvisor";
  sourceUrl?: string;
  reviewDate?: string;
  experienceDate?: string;
  stars: number;
  platformVerified?: boolean;
};

export type TourSummary = Pick<
  TourCardData,
  | "_id"
  | "slug"
  | "title"
  | "summary"
  | "duration"
  | "fromPrice"
  | "currency"
  | "featuredImage"
>;

export type LinkedDestination = {
  slug: string;
  title: string;
};

export type TourDetail = TourCardData & {
  highlights: string[];
  included?: string[] | null;
  notIncluded?: string[] | null;
  itinerary: TourItineraryStep[];
  faqs: TourFaq[];
  destinations?: LinkedDestination[] | null;
  galleryImages?: Array<SanityImageValue & { _key: string }> | null;
  googleReviewRating?: ReviewRatingData;
  tripadvisorReviewRating?: ReviewRatingData;
  seo?: { title?: string; description?: string } | null;
  related?: Array<TourSummary | null> | null;
};

export type TourLandingRatings = {
  google?: ReviewRatingData;
  tripadvisor?: ReviewRatingData;
} | null;

// Listing-derived data (slugs, sitemap, ratings) follows the listing window.
const listingFetchOptions = {
  next: { revalidate: REVALIDATE.tourListing, tags: ["sanity:tours"] },
};

// Full tour detail pages / related tours follow the detail window.
const detailFetchOptions = {
  next: { revalidate: REVALIDATE.tourDetail, tags: ["sanity:tours"] },
};

export function getTourSlugs() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<string[]>(tourSlugsQuery, {}, listingFetchOptions);
}

export function getTourLandingRatings() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<TourLandingRatings>(
      tourLandingRatingsQuery,
      {},
      listingFetchOptions,
    );
}

export function getTourTestimonials() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<TourTestimonial[] | null>(testimonialsQuery, {}, {
      next: {
        revalidate: REVALIDATE.tourListing,
        tags: ["sanity:testimonials"],
      },
    })
    .then((reviews) => reviews ?? []);
}

export function getTourSitemapEntries() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<Array<{ slug: string; updatedAt: string }>>(
      '*[_type == "tour" && defined(slug.current)]{"slug": slug.current, "updatedAt": _updatedAt}',
      {},
      listingFetchOptions,
    );
}

export function getTourBySlug(slug: string) {
  return client
    .withConfig({ perspective: "published" })
    .fetch<TourDetail | null>(tourBySlugQuery, { slug }, detailFetchOptions);
}

export function getOtherTours(slug: string) {
  return client
    .withConfig({ perspective: "published" })
    .fetch<TourSummary[]>(otherToursQuery, { slug }, detailFetchOptions);
}
