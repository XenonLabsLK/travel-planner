import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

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