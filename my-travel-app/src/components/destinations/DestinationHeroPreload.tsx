"use client";

import { preconnect, preload } from "react-dom";

type DestinationHeroPreloadProps = {
  desktopImageUrl: string | null;
  desktopImageSrcSet: string | null;
  mobileImageUrl: string | null;
  mobileImageSrcSet: string | null;
};

/**
 * Resource hints for the destination hero. Rendered as a Client Component so
 * React hoists the hints into <head> during SSR (server components currently
 * ignore react-dom preload/preconnect calls). The media queries match the
 * hero <picture> so only the variant the browser will use is fetched.
 */
export function DestinationHeroPreload({
  desktopImageUrl,
  desktopImageSrcSet,
  mobileImageUrl,
  mobileImageSrcSet,
}: DestinationHeroPreloadProps) {
  preconnect("https://cdn.sanity.io");

  if (desktopImageUrl && desktopImageSrcSet) {
    preload(desktopImageUrl, {
      as: "image",
      fetchPriority: "high",
      media: "(min-width: 640px)",
      imageSrcSet: desktopImageSrcSet,
      imageSizes: "100vw",
    });
  }

  if (mobileImageUrl && mobileImageSrcSet) {
    preload(mobileImageUrl, {
      as: "image",
      fetchPriority: "high",
      media: "(max-width: 639.98px)",
      imageSrcSet: mobileImageSrcSet,
      imageSizes: "100vw",
    });
  }

  return null;
}
