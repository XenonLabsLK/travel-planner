import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";
import type { SanityImageValue } from "@/sanity/queries/tours";

export type BlogPortableBlock = {
  _key: string;
  _type: "block";
  style?: string;
  listItem?: string;
  level?: number;
  markDefs?: Array<{ _key: string; _type: string; href?: string }>;
  children?: Array<{
    _key?: string;
    _type?: string;
    text?: string;
    marks?: string[];
  }>;
};

export type BlogPostCard = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  authorName?: string | null;
  heroImage?: SanityImageValue | null;
  relatedDestination?: {
    title: string;
    slug: string;
    image?: SanityImageValue | null;
  } | null;
};

export type BlogDestinationMedia = {
  image?: SanityImageValue | null;
  activitiesFeatureImage?: SanityImageValue | null;
  landmarkImages?: Array<{ image?: SanityImageValue | null } | null> | null;
};

export type BlogPostDetail = BlogPostCard & {
  body: BlogPortableBlock[];
  seo?: { title?: string | null; description?: string | null } | null;
  relatedTour?: { title: string; slug: string } | null;
  destinationImages?: BlogDestinationMedia | null;
};

const imageFields = `
  _type,
  asset,
  "assetData": asset->{
    _id,
    url,
    metadata { lqip, dimensions { width, height } }
  },
  hotspot,
  crop
`;

const blogCardFields = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  authorName,
  "heroImage": heroImage { ${imageFields}, "alt": coalesce(alt, ^.title) },
  "relatedDestination": relatedDestination->{
    title,
    "slug": slug.current,
    "image": image { ${imageFields}, "alt": coalesce(alt, ^.title) }
  }
`;

const blogFetchOptions = {
  next: { revalidate: REVALIDATE.destination, tags: ["sanity:blog"] },
};

const homeBlogFetchOptions = {
  next: {
    revalidate: REVALIDATE.frequentSingleton,
    tags: ["sanity:homePage", "sanity:blog"],
  },
};

export function getBlogPosts(): Promise<BlogPostCard[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<BlogPostCard[]>(
      `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { ${blogCardFields} }`,
      {},
      blogFetchOptions,
    );
}

export function getHomeFeaturedBlogPosts(): Promise<BlogPostCard[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<Array<BlogPostCard | null>>(
      `coalesce(*[_type == "homePage"][0].featuredBlogPosts[]->{ ${blogCardFields} }, [])`,
      {},
      homeBlogFetchOptions,
    )
    .then((posts) => posts.filter((post): post is BlogPostCard => Boolean(post?.slug)));
}

export function getBlogPostSlugs(): Promise<string[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<string[]>(
      '*[_type == "post" && defined(slug.current)].slug.current',
      {},
      blogFetchOptions,
    );
}

export function getBlogSitemapEntries() {
  return client
    .withConfig({ perspective: "published" })
    .fetch<Array<{ slug: string; updatedAt: string }>>(
      '*[_type == "post" && defined(slug.current)]{"slug": slug.current, "updatedAt": _updatedAt}',
      {},
      blogFetchOptions,
    );
}

export function getBlogPostBySlug(slug: string): Promise<BlogPostDetail | null> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<BlogPostDetail | null>(
      `*[_type == "post" && slug.current == $slug][0]{
        ${blogCardFields},
        body,
        seo,
        "relatedTour": relatedTour->{"slug": slug.current, title},
        "destinationImages": relatedDestination->{
          "image": image { ${imageFields}, "alt": coalesce(alt, ^.title) },
          "activitiesFeatureImage": activitiesFeatureImage { ${imageFields}, "alt": coalesce(alt, ^.title) },
          "landmarkImages": landmarks[defined(image.asset)]{
            "image": image { ${imageFields}, "alt": coalesce(alt, ^.title) }
          }
        }
      }`,
      { slug },
      blogFetchOptions,
    );
}

export function getBlogPostsForDestination(
  destinationId: string,
): Promise<BlogPostCard[]> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<BlogPostCard[]>(
      `*[_type == "post" && relatedDestination._ref == $destinationId] | order(publishedAt desc) { ${blogCardFields} }`,
      { destinationId },
      blogFetchOptions,
    )
    .catch(() => []);
}
