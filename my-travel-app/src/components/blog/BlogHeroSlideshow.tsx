"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { getSanityImageUrlNatural } from "@/sanity/image";
import type { SanityImageValue } from "@/sanity/queries/tours";

const SLIDE_INTERVAL_MS = 10_000;

/**
 * Delivery variants are resized from the original: lighter compression for
 * phones/tablets, higher quality for desktop widths.
 */
const HERO_WIDTHS = [640, 960, 1280, 1600, 1920, 2560, 3200];
const MOBILE_TABLET_MAX_WIDTH = 1280;
const MOBILE_TABLET_QUALITY = 85;
const DESKTOP_QUALITY = 90;

function qualityForWidth(width: number) {
  return width <= MOBILE_TABLET_MAX_WIDTH
    ? MOBILE_TABLET_QUALITY
    : DESKTOP_QUALITY;
}

/**
 * Full-bleed hero slide. Uses the asset's original uncropped framing
 * (width-only CDN URL) with a responsive srcset so phones, tablets and
 * desktops each download a size that matches their screen.
 */
function HeroSlideImage({
  image,
  priority,
}: {
  image: SanityImageValue;
  priority: boolean;
}) {
  const srcSet = HERO_WIDTHS.map(
    (width) =>
      `${getSanityImageUrlNatural(image, width, qualityForWidth(width))} ${width}w`,
  ).join(", ");
  const src =
    image.assetData?.url ??
    getSanityImageUrlNatural(image, 3200, DESKTOP_QUALITY);

  return (
    // Native img: next/image cannot take a custom responsive srcset.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes="100vw"
      alt=""
      loading="eager"
      fetchPriority={priority ? "high" : "low"}
      className="absolute inset-0 size-full object-cover"
    />
  );
}

/**
 * Calm crossfade slideshow for the blog post hero. Slides are decorative
 * (the title overlay carries the meaning); the control lets people pause or
 * jump between images, and reduced-motion users get a single static image.
 * Non-active slides stay mounted so they load in the background.
 */
export function BlogHeroSlideshow({ images }: { images: SanityImageValue[] }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isOffscreen, setIsOffscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setIsHidden(document.visibilityState === "hidden");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  // Stop cycling once the hero has fully left the viewport, resume when it returns.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsOffscreen(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      reduceMotion ||
      isPaused ||
      isHovered ||
      isHidden ||
      isOffscreen ||
      images.length < 2
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [reduceMotion, isPaused, isHovered, isHidden, isOffscreen, images.length]);

  if (images.length === 0) return null;

  if (reduceMotion) {
    return (
      <div className="absolute inset-0">
        <HeroSlideImage image={images[0]} priority />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {images.map((image, i) => {
        const active = i === index;
        // Request budget: only the visible slide (and the one already fading
        // out) plus the next slide are mounted. Later slides load only if the
        // visitor actually stays to watch them.
        const isMounted = i <= index || i === index + 1;
        if (!isMounted) return null;
        return (
          <div
            key={image.asset._ref}
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className={`relative size-full ${
                images.length > 1 ? "transition-transform ease-linear" : ""
              } ${
                images.length > 1
                  ? active
                    ? "scale-100 duration-[10000ms]"
                    : "scale-[1.06] duration-0"
                  : ""
              }`}
            >
              <HeroSlideImage image={image} priority={i === 0} />
            </div>
          </div>
        );
      })}

      {images.length > 1 ? (
        <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2.5 sm:right-6 sm:bottom-6">
          <div className="flex items-center gap-1.5">
            {images.map((image, i) => (
              <button
                key={image.asset._ref}
                type="button"
                aria-label={`Show hero image ${i + 1} of ${images.length}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background ${
                  i === index
                    ? "w-5 bg-background"
                    : "w-1.5 bg-background/50 hover:bg-background/75"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-pressed={isPaused}
            aria-label={isPaused ? "Play hero slideshow" : "Pause hero slideshow"}
            className="grid size-6 place-items-center rounded-full border border-background/40 text-background/80 transition-colors hover:border-background hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
          >
            <span aria-hidden="true" className="text-[9px] leading-none">
              {isPaused ? "▶" : "❚❚"}
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
