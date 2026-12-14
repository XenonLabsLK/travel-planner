import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/sanity/client";
import type { SanityImageValue } from "@/sanity/queries/tours";

const { projectId, dataset } = client.config();

if (!projectId || !dataset) {
  throw new Error(
    "Sanity image URLs require a configured project ID and dataset.",
  );
}

const imageBuilder = createImageUrlBuilder({ projectId, dataset });

export function getSanityImageUrl(
  image: SanityImageValue,
  width: number,
  height: number,
  quality = 80,
) {
  return imageBuilder
    .image(image)
    .width(width)
    .height(height)
    .fit("crop")
    .auto("format")
    .quality(quality)
    .url();
}

/**
 * Width-only URL that keeps the asset's natural aspect ratio (no crop-fit).
 * Used on phones so the full featured image stays visible.
 */
export function getSanityImageUrlNatural(
  image: SanityImageValue,
  width: number,
  quality = 80,
) {
  return imageBuilder
    .image(image)
    .width(width)
    .auto("format")
    .quality(quality)
    .url();
}
