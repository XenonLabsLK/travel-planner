import type { SanityImageValue } from "@/sanity/queries/tours";

/**
 * Blog imagery reuses already-uploaded Sanity images only:
 * the post's own hero image first, then its related destination's image.
 * No fallback/local assets and no extra uploads — destinations with no
 * image yet simply keep their placeholders until images are added there.
 */
export function resolveBlogImage(params: {
  heroImage?: SanityImageValue | null;
  relatedDestinationImage?: SanityImageValue | null;
}): SanityImageValue | null {
  if (params.heroImage?.asset) return params.heroImage;
  if (params.relatedDestinationImage?.asset) {
    return params.relatedDestinationImage;
  }
  return null;
}

/**
 * Hero slideshow imagery for a blog post: the post hero (legacy), then the
 * related destination's own photos (main image, activities image, landmark
 * images), deduped by asset and capped at four. No invented images.
 */
export function resolveBlogHeroImages(params: {
  heroImage?: SanityImageValue | null;
  destinationImage?: SanityImageValue | null;
  activitiesFeatureImage?: SanityImageValue | null;
  landmarkImages?: Array<{ image?: SanityImageValue | null } | null> | null;
}): SanityImageValue[] {
  const candidates = [
    params.heroImage,
    params.destinationImage,
    params.activitiesFeatureImage,
    ...(params.landmarkImages ?? []).map((entry) => entry?.image ?? null),
  ];

  const seen = new Set<string>();
  const images: SanityImageValue[] = [];

  for (const image of candidates) {
    if (!image?.asset) continue;
    const id = image.asset._ref;
    if (seen.has(id)) continue;
    seen.add(id);
    images.push(image);
    if (images.length === 4) break;
  }

  return images;
}
