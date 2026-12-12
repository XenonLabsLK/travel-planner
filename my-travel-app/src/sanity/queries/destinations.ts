import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

export interface DestinationCardItem {
  _id: string;
  region: string;
  title: string;
  slug: string;
  summary: string;
  image?: {
    asset?: { _ref?: string; _type?: string };
    alt?: string;
    hotspot?: { x: number; y: number };
    crop?: { top: number; bottom: number; left: number; right: number };
  };
}

const DESTINATION_FIELDS = `{
  _id,
  region,
  title,
  "slug": slug.current,
  summary,
  image
}`;

export async function getHomeDestinations(): Promise<DestinationCardItem[]> {
  return client.fetch(
    `coalesce(
      *[_type == "homePage" && _id == "homePage"][0].featuredDestinations[]->${DESTINATION_FIELDS},
      *[_type == "destination"] | order(order asc, _createdAt asc)[0...3] ${DESTINATION_FIELDS}
    )`
  );
}

export async function getDestinations(): Promise<DestinationCardItem[]> {
  return client.fetch(
    `*[_type == "destination"] | order(order asc, _createdAt asc) ${DESTINATION_FIELDS}`,
    {},
    { next: { revalidate: REVALIDATE.destination } },
  );
}