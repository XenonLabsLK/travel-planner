"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  getSanityImageUrl,
  getSanityImageUrlNatural,
} from "@/sanity/image";
import type { SanityImageValue } from "@/sanity/queries/tours";

/** Clamp for the phone hero box so it never gets absurdly tall or short. */
const MIN_RATIO = 1;
const MAX_RATIO = 2.6;
const FALLBACK_RATIO = 1.6;

/** Featured heroes are the page's focal image, so serve them at high quality. */
const HERO_QUALITY = 90;

/** Responsive candidates; the browser downloads the smallest sharp one. */
const DESKTOP_WIDTHS = [1024, 1440, 1920, 2560, 3200];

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
 * Responsive desktop candidates at the requested crop ratio. Capped at the
 * asset's real width so the CDN never upscales a smaller original.
 */
function getDesktopSrcSet(
  image: SanityImageValue,
  baseWidth: number,
  baseHeight: number,
) {
  const displayed = getDisplayedDimensions(image);
  const maxWidth =
    displayed?.width ??
    Math.max(baseWidth, DESKTOP_WIDTHS[DESKTOP_WIDTHS.length - 1] ?? baseWidth);
  const ratio = baseHeight / baseWidth;
  const widths = DESKTOP_WIDTHS.filter((width) => width <= maxWidth);

  if (widths.length === 0) widths.push(maxWidth);

  return widths
    .map((width) => {
      const height = Math.max(1, Math.round(width * ratio));
      return `${getSanityImageUrl(image, width, height, HERO_QUALITY)} ${width}w`;
    })
    .join(", ");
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
  mobileWidth = 900,
  mobileHeight = 760,
  objectPosition,
  imageClassName = "",
  cropStartPx = 0,
}: {
  image?: SanityImageValue | null;
  priority?: boolean;
  className?: string;
  desktopWidth?: number;
  desktopHeight?: number;
  coverMobile?: boolean;
  mobileWidth?: number;
  mobileHeight?: number;
  objectPosition?: string;
  imageClassName?: string;
  /** Skip this many pixels from the image's left edge before cropping (clamped). */
  cropStartPx?: number;
}) {
  const { clamped, extreme } = getHeroRatio(image);
  const displayed = getDisplayedDimensions(image);
  const isAbsolutelyPositioned = className.split(/\s+/).includes("absolute");
  const useContainOnMobile = extreme && !coverMobile;
  const desktopSrcSet = image?.asset
    ? getDesktopSrcSet(image, desktopWidth, desktopHeight)
    : undefined;

  const imgRef = useRef<HTMLImageElement>(null);
  const [cropOffset, setCropOffset] = useState<number | null>(null);

  // Start the crop `cropStartPx` from the image's left edge below desktop,
  // clamped to the horizontal overflow so no blank strip can appear.
  useEffect(() => {
    if (!cropStartPx) return;

    const measure = () => {
      const img = imgRef.current;
      if (!img || !img.naturalWidth || !img.naturalHeight) return;
      const box = img.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const displayedWidth = Math.max(
        box.width,
        box.height * (img.naturalWidth / img.naturalHeight),
      );
      const overflow = Math.max(0, displayedWidth - box.width);
      const shift = Math.min(cropStartPx, overflow);
      setCropOffset(window.innerWidth >= 1024 || shift <= 0 ? null : shift);
    };

    measure();
    const img = imgRef.current;
    img?.addEventListener("load", measure);
    window.addEventListener("resize", measure);
    return () => {
      img?.removeEventListener("load", measure);
      window.removeEventListener("resize", measure);
    };
  }, [cropStartPx]);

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
              srcSet={desktopSrcSet}
              sizes="100vw"
            />
            <img
              ref={imgRef}
              src={
                coverMobile
                  ? getSanityImageUrl(image, mobileWidth, mobileHeight, HERO_QUALITY)
                  : getSanityImageUrlNatural(image, 1200, HERO_QUALITY)
              }
              alt={image.alt}
              width={coverMobile ? mobileWidth : displayed?.width}
              height={coverMobile ? mobileHeight : displayed?.height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              style={{
                ...(objectPosition ? { objectPosition } : {}),
                ...(cropOffset != null
                  ? { objectPosition: `-${cropOffset}px center` }
                  : {}),
              }}
              className={`size-full ${
                useContainOnMobile
                  ? "object-contain sm:object-cover"
                  : "object-cover"
              } ${imageClassName}`}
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
