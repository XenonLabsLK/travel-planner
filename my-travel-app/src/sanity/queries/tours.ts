import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

const imageFields = `
  _type,
  asset,
  "assetData": asset->{
    _id,
    url,
    metadata { lqip, dimensions { width, height } }
  },
  alt,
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
  interestCategories,
  duration,
  locationLabel,
  distinguishingDetail,
  groupSize,
  pickupRegion,
  fromPrice,
  currency,
  "featuredImage": featuredImage { ${imageFields} },
  "galleryImages": galleryImages[]{ _key, ${imageFields} },
  "googleReviewRating": select(
    defined(googleReviewRating.sourceUrl) && defined(googleReviewRating.asOf) =>
      googleReviewRating { value, count, sourceUrl, asOf }
  ),
  "tripadvisorReviewRating": select(
    defined(tripadvisorReviewRating.sourceUrl) && defined(tripadvisorReviewRating.asOf) =>
      tripadvisorReviewRating { value, count, sourceUrl, asOf }
  ),
  "rating": select(
    defined(rating.sourceUrl) && defined(rating.asOf) => rating { source, value, count, sourceUrl, asOf }
  )
`;

export const toursLandingPageQuery = `
  *[
    _type == "toursLandingPage" &&
    _id == "toursLandingPage"
  ][0]{
    "featuredImage": featuredImage { ${imageFields} },
    featuredTitle,
    featuredSummary,
    "featuredTour": featuredTour->{ ${tourFields} },
    "tours": array::compact(tours[]->{ ${tourFields} }),
    "googleReviewRating": select(
      defined(googleReviewRating.sourceUrl) && defined(googleReviewRating.asOf) =>
        googleReviewRating { value, count, sourceUrl, asOf }
    ),
    "tripadvisorReviewRating": select(
      defined(tripadvisorReviewRating.sourceUrl) && defined(tripadvisorReviewRating.asOf) =>
        tripadvisorReviewRating { value, count, sourceUrl, asOf }
    )
  }
`;

export type SanityImageValue = {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  assetData?: {
    _id: string;
    url: string;
    metadata?: {
      lqip?: string;
      dimensions?: { width: number; height: number };
    };
  };
  alt: string;
  hotspot?: { x: number; y: number; width: number; height: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type TourCardData = {
  _id: string;
  slug: string;
  title: string;
  summary: string;
  category: "day" | "multi-day";
  interestCategory?: string;
  interestCategories?: string[] | null;
  duration: string;
  locationLabel: string;
  distinguishingDetail?: string;
  groupSize: string;
  pickupRegion: string;
  fromPrice?: number | null;
  currency?: "USD" | "LKR" | null;
  featuredImage: SanityImageValue | null;
  galleryImages?: Array<SanityImageValue & { _key: string }>;
  googleReviewRating?: ReviewRatingData;
  tripadvisorReviewRating?: ReviewRatingData;
  rating?: {
    source: "Google" | "Tripadvisor";
    value: number;
    count: number;
    sourceUrl: string;
    asOf: string;
  };
};

export type ToursLandingPageData = {
  featuredImage: SanityImageValue | null;
  featuredTitle?: string | null;
  featuredSummary?: string | null;
  featuredTour: TourCardData | null;
  tours: TourCardData[];
  googleReviewRating?: ReviewRatingData;
  tripadvisorReviewRating?: ReviewRatingData;
};

export type ReviewRatingData = {
    value: number;
    count: number;
    sourceUrl: string;
    asOf: string;
};

export async function getToursLandingPage() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<ToursLandingPageData | null>(
      toursLandingPageQuery,
      {},
      {
        next: { revalidate: REVALIDATE.tourListing, tags: ["sanity:tours"] },
      },
    );
}

export type HomeTourCarouselItem = {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  homeSubtitle?: string | null;
  image: SanityImageValue | null;
};

export const homeToursQuery = `
  coalesce(
    array::compact(*[_type == "toursLandingPage" && _id == "toursLandingPage"][0].tours[]->{
      _id,
      "title": coalesce(shortTitle, title),
      "slug": slug.current,
      summary,
      homeSubtitle,
      "image": featuredImage {
        ${imageFields},
        "alt": coalesce(alt, ^.featuredImageAlt, ^.title)
      }
    }),
    *[_type == "tour"] | order(_createdAt asc) {
      _id,
      "title": coalesce(shortTitle, title),
      "slug": slug.current,
      summary,
      homeSubtitle,
      "image": featuredImage {
        ${imageFields},
        "alt": coalesce(alt, ^.featuredImageAlt, ^.title)
      }
    }
  )
`;

export async function getHomeTours(): Promise<HomeTourCarouselItem[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<HomeTourCarouselItem[]>(
      homeToursQuery,
      {},
      {
        next: { revalidate: REVALIDATE.tourListing, tags: ["sanity:tours"] },
      },
    );
}