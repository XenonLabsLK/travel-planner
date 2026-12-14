import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/tour-utils";
import { getDestinationSitemapEntries } from "@/sanity/queries/destinations";
import { getTourSitemapEntries } from "@/sanity/queries/tourDetail";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tours, destinations] = await Promise.all([
    getTourSitemapEntries(),
    getDestinationSitemapEntries(),
  ]);

  return [
    { url: `${SITE_URL}/`, priority: 1, changeFrequency: "weekly" },
    { url: `${SITE_URL}/tours`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${SITE_URL}/destinations`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${SITE_URL}/about`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${SITE_URL}/contact`, priority: 0.7, changeFrequency: "monthly" },
    ...destinations.map(({ slug, updatedAt }) => ({
      url: `${SITE_URL}/destinations/${slug}`,
      lastModified: new Date(updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...tours.map(({ slug, updatedAt }) => ({
      url: `${SITE_URL}/tours/${slug}`,
      lastModified: new Date(updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
