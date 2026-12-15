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
