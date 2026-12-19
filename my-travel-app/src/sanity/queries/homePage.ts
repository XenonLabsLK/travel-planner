import type { PortableTextBlock } from "@portabletext/react";
import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

export type HomePageFaq = {
  _key: string;
  question: string;
  answer: PortableTextBlock[];
};

export type PlanJourneyImagesData = {
  bannerImageUrl?: string | null;
  bannerImageAlt?: string | null;
  faqs?: HomePageFaq[] | null;
};

export const planJourneyImagesQuery = `
  *[_type == "homePage"][0] {
    "bannerImageUrl": coalesce(planJourney.bannerImage.asset->url + "?w=1800&q=85&fm=webp", null),
    "bannerImageAlt": planJourney.bannerImage.alt,
    "faqs": planJourney.faqs[]{_key, question, answer}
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