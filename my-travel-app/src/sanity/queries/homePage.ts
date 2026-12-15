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
    "pillImageUrl": planJourney.pillImage.asset->url,
    "pillImageAlt": planJourney.pillImage.alt,
    "bannerImageUrl": planJourney.bannerImage.asset->url,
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