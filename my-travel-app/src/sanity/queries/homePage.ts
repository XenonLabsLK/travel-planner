import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

export type PlanJourneyImagesData = {
  pillImageUrl?: string | null;
  pillImageAlt?: string | null;
  bannerImageUrl?: string | null;
  bannerImageAlt?: string | null;
};

export const planJourneyImagesQuery = `
  *[_type == "homePage"][0] {
    "pillImageUrl": coalesce(planJourney.pillImage.asset->url + "?w=800&q=85&fm=webp", null),
    "pillImageAlt": planJourney.pillImage.alt,
    "bannerImageUrl": coalesce(planJourney.bannerImage.asset->url + "?w=1800&q=85&fm=webp", null),
    "bannerImageAlt": planJourney.bannerImage.alt
  }
`;

export async function getPlanJourneyImages(): Promise<PlanJourneyImagesData | null> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<PlanJourneyImagesData | null>(
      planJourneyImagesQuery,
      {},
      {
        next: { revalidate: REVALIDATE.frequentSingleton, tags: ["sanity:homePage"] },
      },
    );
}