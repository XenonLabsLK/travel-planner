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
 * Hero imagery for a blog post: the hero images uploaded in Sanity for the
 * slideshow, deduped by asset and capped at four. Without uploads it falls
 * back to the related destination's single feature image (no slideshow).
 */
export function resolveBlogHeroImages(params: {
  heroImages?: Array<SanityImageValue | null> | null;
  destinationImage?: SanityImageValue | null;
}): SanityImageValue[] {
  const uploaded = params.heroImages ?? [];
  const candidates = uploaded.some((image) => image?.asset)
    ? uploaded
    : [params.destinationImage];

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
