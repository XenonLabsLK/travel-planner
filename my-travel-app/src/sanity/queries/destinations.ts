import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";

export interface DestinationImage {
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
  alt?: string;
  hotspot?: { x: number; y: number; width: number; height: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface DestinationCardItem {
  _id: string;
  region: string;
  primaryRegion?: string | null;
  secondaryRegions?: string[] | null;
  places?: string | null;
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

export interface DestinationTourLink {
  _id: string;
  title: string;
  slug: string;
  featuredImage?: DestinationImage | null;
}

export interface DestinationDetailSection {
  _key: string;
  title: string;
  description: string;
  image: DestinationImage;
}

export interface DestinationActivity {
  _key: string;
  title: string;
  description: string;
}

export interface DestinationQuickFact {
  _key: string;
  label: string;
  value: string;
}

export interface DestinationDetailData extends DestinationCardItem {
  detailDescription?: string | null;
  heroHeadline?: string | null;
  activities?: DestinationActivity[] | null;
  activitiesFeatureImage?: DestinationImage | null;
  activitiesImageCaption?: string | null;
  quickFacts?: DestinationQuickFact[] | null;
  localAdvice?: DestinationQuickFact[] | null;
  itineraryTip?: string | null;
  landmarks?: DestinationDetailSection[] | null;
  closingTitle?: string | null;
  closingDescription?: string | null;
  closingQuote?: string | null;
  closingCtaLabel?: string | null;
  closingCtaTour?: { slug: string } | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  previousDestination?: Pick<DestinationCardItem, "_id" | "title" | "slug" | "image"> | null;
  nextDestination?: Pick<DestinationCardItem, "_id" | "title" | "slug" | "image"> | null;
}

export interface DestinationsLandingPageData {
  heroBackgroundImage?: DestinationImage | null;
  heroImage?: DestinationImage | null;
  secondaryHeroImage?: DestinationImage | null;
  faqs?: DestinationFaq[] | null;
  seo?: {
    title?: string | null;
    description?: string | null;
  } | null;
}

const DESTINATION_FIELDS = `{
  _id,
  "region": coalesce(region, primaryRegion),
  "primaryRegion": coalesce(region, primaryRegion),
  "secondaryRegions": coalesce(secondaryRegions, []),
  places,
  title,
  "slug": slug.current,
  summary,
  "image": image{
    _type,
    asset,
    "assetData": asset->{
      _id,
      url,
      metadata { lqip, dimensions { width, height } }
    },
    "alt": coalesce(alt, ^.title),
    hotspot,
    crop
  }
}`;

const DESTINATION_DETAIL_FIELDS = `{
  _id,
  "region": coalesce(region, primaryRegion),
  "primaryRegion": coalesce(region, primaryRegion),
  "secondaryRegions": coalesce(secondaryRegions, []),
  places,
  title,
  "slug": slug.current,
  summary,
  detailDescription,
  heroHeadline,
  activitiesImageCaption,
  "localAdvice": localAdvice[]{_key, label, value},
  itineraryTip,
  closingTitle,
  closingDescription,
  closingQuote,
  closingCtaLabel,
  "closingCtaTour": closingCtaTour->{"slug": slug.current},
  seoTitle,
  seoDescription,
  "image": image{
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
  },
  "activitiesFeatureImage": activitiesFeatureImage{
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
  },
  "activities": activities[]{
    _key,
    title,
    description
  },
  "quickFacts": quickFacts[]{_key, label, value},
  "landmarks": landmarks[]{
    _key,
    title,
    description,
    "image": image{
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
    }
  }
}`;

const destinationDetailFetchOptions = {
  next: {
    revalidate:
      process.env.NODE_ENV === "development" ? 0 : REVALIDATE.destination,
    tags: ["sanity:destinations"],
  },
};

export function getDestinationSlugs() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<string[]>(
      '*[_type == "destination" && defined(slug.current)].slug.current',
      {},
      destinationDetailFetchOptions,
    );
}

export function getDestinationSitemapEntries() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<Array<{ slug: string; updatedAt: string }>>(
      '*[_type == "destination" && defined(slug.current)]{"slug": slug.current, "updatedAt": _updatedAt}',
      {},
      destinationDetailFetchOptions,
    );
}

export async function getDestinationBySlug(
  slug: string,
): Promise<DestinationDetailData | null> {
  const [destination, destinations] = await Promise.all([
    client
      .withConfig({ perspective: "published" })
      .fetch<DestinationDetailData | null>(
        `*[_type == "destination" && slug.current == $slug][0]${DESTINATION_DETAIL_FIELDS}`,
        { slug },
        destinationDetailFetchOptions,
      ),
    getDestinations(),
  ]);

  if (!destination) return null;

  const destinationIndex = destinations.findIndex((item) => item.slug === slug);
  return {
    ...destination,
    previousDestination:
      destinationIndex > 0 ? (destinations[destinationIndex - 1] ?? null) : null,
    nextDestination:
      destinationIndex >= 0 ? (destinations[destinationIndex + 1] ?? null) : null,
  };
}

export async function getHomeDestinations(): Promise<DestinationCardItem[]> {
  return client.fetch(
    `coalesce(
      *[_type == "homePage" && _id == "homePage"][0].featuredDestinations[]->${DESTINATION_FIELDS},
      *[_type == "destination"] | order(_createdAt asc)[0...5] ${DESTINATION_FIELDS}
    )`,
    {},
    { next: { revalidate: REVALIDATE.destination } },
  );
}

export async function getDestinations(): Promise<DestinationCardItem[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<DestinationCardItem[]>(
      `array::compact(*[_type == "destinationsLandingPage" && _id == "destinationsLandingPage"][0].destinations[]->${DESTINATION_FIELDS})`,
      {},
      {
        next: {
          revalidate: REVALIDATE.tourListing,
          tags: ["sanity:destinations"],
        },
      },
    )
    .then((destinations) => destinations ?? []);
}

const destinationsLandingPageQuery = `*[
  _type == "destinationsLandingPage" &&
  _id == "destinationsLandingPage"
][0]{
  "heroBackgroundImage": heroBackgroundImage{
    _type,
    asset,
    alt,
    hotspot,
    crop
  },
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

  seo { title, description },
  "faqs": faqs[]{_key, question, answer}
}`;

export async function getToursForDestination(
  destinationId: string,
): Promise<DestinationTourLink[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<DestinationTourLink[]>(
      `*[_type == "tour" && $destinationId in destinations[]->_id] | order(title asc)[0...3] {
        _id,
        title,
        "slug": slug.current,
        "featuredImage": featuredImage {
          _type,
          asset,
          "assetData": asset->{
            _id,
            url,
            metadata { lqip, dimensions { width, height } }
          },
          "alt": coalesce(alt, ^.featuredImageAlt, ^.title),
          hotspot,
          crop
        }
      }`,
      { destinationId },
      {
        next: {
          revalidate: REVALIDATE.destination,
          tags: ["sanity:destinations", "sanity:tours"],
        },
      },
    );
}

export async function getDestinationsLandingPage() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<DestinationsLandingPageData | null>(
      destinationsLandingPageQuery,
      {},
      {
        next: {
          revalidate: REVALIDATE.tourListing,
          tags: ["sanity:destinations"],
        },
      },
    );
}