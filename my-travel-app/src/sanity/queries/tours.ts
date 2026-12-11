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
  duration,
  locationLabel,
  distinguishingDetail,
  groupSize,
  pickupRegion,
  fromPrice,
  currency,
  "featuredImage": featuredImage { ${imageFields} },
  "cardImages": cardImages[]{ _key, ${imageFields} },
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
    "featuredTour": featuredTour->{ ${tourFields} },
    "tours": tours[]->{ ${tourFields} },
    "reviewRating": select(
      defined(reviewRating.sourceUrl) && defined(reviewRating.asOf) =>
        reviewRating { source, value, count, sourceUrl, asOf }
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
  duration: string;
  locationLabel: string;
  distinguishingDetail?: string;
  groupSize: string;
  pickupRegion: string;
  fromPrice: number;
  currency: "USD" | "LKR";
  featuredImage: SanityImageValue | null;
  cardImages?: Array<SanityImageValue & { _key: string }>;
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
  featuredTour: TourCardData | null;
  tours: TourCardData[];
  reviewRating?: {
    source: "Google" | "Tripadvisor";
    value: number;
    count: number;
    sourceUrl: string;
    asOf: string;
  };
};

export async function getToursLandingPage() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<ToursLandingPageData | null>(
      toursLandingPageQuery,
      {},
      {
        next: { revalidate: 3600, tags: ["sanity:tours"] },
      },
    );
}
