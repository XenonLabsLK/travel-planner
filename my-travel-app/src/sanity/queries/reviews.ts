import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

/** Overall business rating — the single source for rating pills site-wide. */
export type OverallReviewRating = {
  value: number;
  count: number;
  sourceUrl: string;
  asOf: string;
};

export type OverallRatings = {
  google: OverallReviewRating | null;
  tripadvisor: OverallReviewRating | null;
};

const overallRatingsQuery = `
  *[_type == "testimonials" && _id == "testimonials"][0]{
    "google": select(
      defined(overallGoogleRating.sourceUrl) && defined(overallGoogleRating.asOf) =>
        overallGoogleRating { value, count, sourceUrl, asOf }
    ),
    "tripadvisor": select(
      defined(overallTripadvisorRating.sourceUrl) && defined(overallTripadvisorRating.asOf) =>
        overallTripadvisorRating { value, count, sourceUrl, asOf }
    )
  }
`;

/**
 * Overall Google/Tripadvisor business ratings from the Customer Reviews
 * document — the one place they are edited. Used by the home guide pills,
 * the tours landing hero, and the counts on tour-card rating pills.
 */
export async function getOverallRatings(): Promise<OverallRatings> {
  const result = await client
    .withConfig({ perspective: "published" })
    .fetch<OverallRatings | null>(
      overallRatingsQuery,
      {},
      {
        next: { revalidate: REVALIDATE.frequentSingleton, tags: ["sanity:testimonials"] },
      },
    );
  return result ?? { google: null, tripadvisor: null };
}

export type CustomerReviewItem = {
  _key: string;
  quote: string;
  reviewerName: string;
  source: "Google" | "Tripadvisor";
  stars: number;
  sourceUrl?: string | null;
  reviewDate?: string | null;
  experienceDate?: string | null;
  platformVerified?: boolean;
  tourTag?: string | null;
  tripSubtitle?: string | null;
};

export const homeReviewsQuery = `
  *[_type == "testimonials"][0].reviews[
    permissionConfirmed == true && showOnHomePage == true
  ][0...6] {
    _key,
    quote,
    reviewerName,
    source,
    stars,
    sourceUrl,
    reviewDate,
    experienceDate,
    platformVerified,
    tourTag,
    tripSubtitle
  }
`;

export async function getHomeReviews(): Promise<CustomerReviewItem[]> {
  const results = await client
    .withConfig({ perspective: "published" })
    .fetch<CustomerReviewItem[] | null>(
      homeReviewsQuery,
      {},
      {
        next: { revalidate: REVALIDATE.frequentSingleton, tags: ["sanity:testimonials"] },
      },
    );

  return results ?? [];
}