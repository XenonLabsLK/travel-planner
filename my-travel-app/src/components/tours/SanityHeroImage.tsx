import type { CSSProperties } from "react";
import {
  getSanityImageUrl,
  getSanityImageUrlNatural,
} from "@/sanity/image";
import type { SanityImageValue } from "@/sanity/queries/tours";

/** Clamp for the phone hero box so it never gets absurdly tall or short. */
const MIN_RATIO = 1;
const MAX_RATIO = 2.6;
const FALLBACK_RATIO = 1.6;

type HeroRatio = {
  clamped: number;
  extreme: boolean;
};

/**
 * Pixel size after Sanity's hotspot crop. The image CDN applies that crop to
 * the width-only URL too, so this is the ratio the photo is actually shown at.
 */
function getDisplayedDimensions(image?: SanityImageValue | null) {
  const dimensions = image?.assetData?.metadata?.dimensions;
  if (!dimensions?.width || !dimensions?.height) return null;

  const crop = image?.crop;
  return {
    width: Math.max(
      1,
      Math.round(
        dimensions.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)),
      ),
    ),
    height: Math.max(
      1,
      Math.round(
        dimensions.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)),
      ),
    ),
  };
}

function getHeroRatio(image?: SanityImageValue | null): HeroRatio {
  const dimensions = getDisplayedDimensions(image);
  if (!dimensions) {
    return { clamped: FALLBACK_RATIO, extreme: false };
  }

  const ratio = dimensions.width / dimensions.height;
  return {
    clamped: Math.min(Math.max(ratio, MIN_RATIO), MAX_RATIO),
    extreme: ratio < MIN_RATIO || ratio > MAX_RATIO,
  };
}

/**
 * Featured-image frame for the two tour heroes.
 *
 * On phones the box takes the photo's real aspect ratio (clamped) and the
 * default source keeps its natural ratio, so the whole photo is visible.
 * Extreme shapes fall back to `object-contain` over a tiny blurred backdrop.
 * From `sm` up the original cropped source and overlay hero are used, exactly
 * as before.
 */
export function SanityHeroImage({
  image,
  priority = false,
  className = "",
  desktopWidth = 2000,
  desktopHeight = 760,
  coverMobile = false,
}: {
  image?: SanityImageValue | null;
  priority?: boolean;
  className?: string;
  desktopWidth?: number;
  desktopHeight?: number;
  coverMobile?: boolean;
}) {
  const { clamped, extreme } = getHeroRatio(image);
  const displayed = getDisplayedDimensions(image);
  const isAbsolutelyPositioned = className.split(/\s+/).includes("absolute");
  const useContainOnMobile = extreme && !coverMobile;

  return (
    <div
      className={`${isAbsolutelyPositioned ? "" : "relative"} overflow-hidden bg-[#E9E5DD] ${className}`}
      style={{ "--hero-ratio": clamped } as CSSProperties}
    >
      {image?.asset ? (
        <>
          {useContainOnMobile ? (
            // Tiny (40px) blurred backdrop for extreme aspect ratios only.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={getSanityImageUrlNatural(image, 40)}
              alt=""
              aria-hidden="true"
              loading={priority ? "eager" : "lazy"}
              fetchPriority="low"
              className="absolute inset-0 size-full scale-110 object-cover blur-xl"
            />
          ) : null}
          <picture className="block size-full">
            <source
              media="(min-width: 640px)"
              srcSet={getSanityImageUrl(image, desktopWidth, desktopHeight)}
            />
            <img
              src={
                coverMobile
                  ? getSanityImageUrl(image, 900, 760)
                  : getSanityImageUrlNatural(image, 1200)
              }
              alt={image.alt}
              width={coverMobile ? 900 : displayed?.width}
              height={coverMobile ? 760 : displayed?.height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              className={`size-full ${
                useContainOnMobile
                  ? "object-contain sm:object-cover"
                  : "object-cover"
              }`}
            />
          </picture>
        </>
      ) : (
        <div
          aria-label="Image placeholder"
          className="absolute inset-0 bg-[linear-gradient(135deg,#233128,#415746)]"
          role="img"
        />
      )}
    </div>
  );
}
