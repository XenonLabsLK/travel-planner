import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

export interface DestinationImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  alt?: string;
  hotspot?: { x: number; y: number; width: number; height: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface DestinationCardItem {
  _id: string;
  region: string;
  places?: string;
  title: string;
  slug: string;
  summary: string;
  image?: DestinationImage | null;
}

export interface DestinationFaq {
  _key?: string;
  question: string;
  answer: string;
}

export interface DestinationsLandingPageData {
  heroImage?: DestinationImage | null;
  secondaryHeroImage?: DestinationImage | null;
  heroCaption?: string | null;
  faqs?: DestinationFaq[] | null;
  seo?: {
    title?: string | null;
    description?: string | null;
  } | null;
}

const DESTINATION_FIELDS = `{
  _id,
  region,
  places,
  title,
  "slug": slug.current,
  summary,
  order,
  "image": image{
    _type,
    asset,
    alt,
    hotspot,
    crop
  }
}`;

export async function getHomeDestinations(): Promise<DestinationCardItem[]> {
  return client.fetch(
    `coalesce(
      *[_type == "homePage" && _id == "homePage"][0].featuredDestinations[]->${DESTINATION_FIELDS},
      *[_type == "destination"] | order(order asc, _createdAt asc)[0...3] ${DESTINATION_FIELDS}
    )`,
    {},
    { next: { revalidate: REVALIDATE.destination } },
  );
}

export async function getDestinations(): Promise<DestinationCardItem[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<DestinationCardItem[]>(
      `*[_type == "destination"] | order(order asc, _createdAt asc) ${DESTINATION_FIELDS}`,
      {},
      {
        next: {
          revalidate: REVALIDATE.destination,
          tags: ["sanity:destinations"],
        },
      },
    );
}

const destinationsLandingPageQuery = `*[
  _type == "destinationsLandingPage" &&
  _id == "destinationsLandingPage"
][0]{
  "heroImage": heroImage{
    _type,
    asset,
    alt,
    hotspot,
    crop
  },
  "secondaryHeroImage": secondaryHeroImage{
    _type,
    asset,
    alt,
    hotspot,
    crop
  },
  heroCaption,
  seo { title, description },
  "faqs": faqs[]{_key, question, answer}
}`;

export async function getDestinationsLandingPage() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<DestinationsLandingPageData | null>(
      destinationsLandingPageQuery,
      {},
      {
        next: {
          revalidate: REVALIDATE.staticConfig,
          tags: ["sanity:destinations"],
        },
      },
    );
}