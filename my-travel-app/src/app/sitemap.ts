import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/tour-utils";
import { getTourSitemapEntries } from "@/sanity/queries/tourDetail";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tours = await getTourSitemapEntries();

  return [
    { url: `${SITE_URL}/`, priority: 1, changeFrequency: "weekly" },
    { url: `${SITE_URL}/tours`, priority: 0.9, changeFrequency: "weekly" },
    ...tours.map(({ slug, updatedAt }) => ({
      url: `${SITE_URL}/tours/${slug}`,
      lastModified: new Date(updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
