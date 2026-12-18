"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { getSanityImageUrl, getSanityImageUrlNatural } from "@/sanity/image";
import type { SanityImageValue } from "@/sanity/queries/tours";

const sans = "font-[family-name:var(--font-dm-sans)]";

/** Alternating tilt so the board feels hand-pinned, straightened on hover. */
const PINBOARD_ROTATIONS = [
  "-rotate-2",
  "rotate-1",
  "-rotate-1",
  "rotate-2",
  "rotate-0",
];

export function TourGallery({ images }: { images: SanityImageValue[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [loadedIndices, setLoadedIndices] = useState<Record<number, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const startedPreload = useRef<Set<number>>(new Set());

  const count = images.length;
  const lightboxWidth = 1400;

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + count) % count));
  }, [count]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % count));
  }, [count]);

  const markLoaded = useCallback((index: number) => {
    setLoadedIndices((prev) => (prev[index] ? prev : { ...prev, [index]: true }));
  }, []);

  // Preload adjacent images first, then the rest once the lightbox is open
  useEffect(() => {
    if (activeIndex === null || count <= 1) return;

    const order: number[] = [
      (activeIndex + 1) % count,
      (activeIndex - 1 + count) % count,
    ];
    for (let i = 0; i < count; i += 1) {
      if (i !== activeIndex && !order.includes(i)) order.push(i);
    }

    for (const idx of order) {
      if (startedPreload.current.has(idx)) continue;
      startedPreload.current.add(idx);
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => markLoaded(idx);
      img.src = getSanityImageUrlNatural(images[idx], lightboxWidth);
    }
  }, [activeIndex, count, images, markLoaded]);

  // Keep the active thumbnail centered in the scrollable strip
  useEffect(() => {
    if (activeIndex === null) return;
    thumbRefs.current[activeIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowLeft") showPrev();
      else if (event.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, close, showPrev, showNext]);

  if (count === 0) return null;

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <section
      aria-labelledby="gallery-heading"
      className="mx-auto w-full max-w-[1180px] px-5 sm:px-8"
    >
      <h2
        id="gallery-heading"
        className="text-center font-serif text-3xl font-semibold text-forest"
      >
        Photo Gallery
      </h2>

      {/* Traveler's pinboard: taped polaroids that straighten on hover */}
      <div className="section-content-gap -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-4 pb-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
        {images.map((image, index) => (
          <button
            key={`${image.asset._ref}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View photo: ${image.alt || `Tour photo ${index + 1}`}`}
            className={`group relative w-[220px] shrink-0 snap-start bg-white p-2.5 pb-3 text-left shadow-[0_10px_24px_rgba(35,49,40,0.14)] transition-all duration-500 ease-out hover:z-10 hover:rotate-0 hover:scale-[1.03] hover:shadow-[0_18px_36px_rgba(35,49,40,0.2)] focus-visible:z-10 focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:w-[240px] lg:w-[260px] ${
              PINBOARD_ROTATIONS[index % PINBOARD_ROTATIONS.length]
            } ${index % 3 === 1 ? "sm:mt-8" : ""}`}
          >
            <span
              aria-hidden="true"
              className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-3 bg-amber/60"
            />
            <span className="relative block aspect-[4/5] overflow-hidden bg-[#E9E5DD]">
              <SanityImageFrame
                image={image}
                width={520}
                height={650}
                sizes="(max-width: 640px) 220px, 260px"
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-forest/0 transition-colors duration-300 group-hover:bg-forest/15"
              />
              {/* Always-visible "opens bigger" affordance (touch users too) */}
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-background/70 text-forest/70 ring-1 ring-forest/10 backdrop-blur-sm transition-colors duration-300 group-hover:bg-background/95 group-hover:text-forest"
              >
                <svg
                  className="size-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </span>
            {image.alt ? (
              <span className="mt-2 block truncate font-handwriting text-base leading-none text-forest/60">
                {image.alt}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Full-screen lightbox viewer */}
      {activeImage !== null && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tour photo gallery"
          className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm"
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 50) {
              if (delta > 0) showPrev();
              else showNext();
            }
          }}
        >
          {/* Top bar */}
          <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-4 text-background sm:px-8">
            <div className="min-w-0">
              <p className={`${sans} text-xs font-semibold tracking-wider text-background/75 uppercase`}>
                {activeIndex + 1} / {count}
              </p>
              {activeImage.alt ? (
                <p className={`mt-0.5 truncate ${sans} text-sm text-background/90`}>
                  {activeImage.alt}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-background transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Main image stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-16">
            {count > 1 ? (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 z-10 grid size-11 place-items-center rounded-full bg-black/50 text-background backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:left-5"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            ) : null}

            <div
              className="relative flex h-full w-full items-center justify-center"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              {!loadedIndices[activeIndex] ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div className="size-8 animate-spin rounded-full border-2 border-white/25 border-t-amber" />
                </div>
              ) : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={activeIndex}
                src={getSanityImageUrlNatural(activeImage, lightboxWidth)}
                alt={activeImage.alt || `Tour photo ${activeIndex + 1}`}
                decoding="async"
                fetchPriority="high"
                onLoad={() => markLoaded(activeIndex)}
                className={`max-h-full max-w-full rounded-lg object-contain select-none transition-opacity duration-200 ${
                  loadedIndices[activeIndex] ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>

            {count > 1 ? (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 z-10 grid size-11 place-items-center rounded-full bg-black/50 text-background backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:right-5"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : null}
          </div>

          {/* Thumbnail strip */}
          {count > 1 ? (
            <div className="flex shrink-0 justify-center overflow-x-auto px-5 pb-5 sm:px-8">
              <div className="flex gap-2">
                {images.map((image, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      ref={(el) => {
                        thumbRefs.current[idx] = el;
                      }}
                      key={`${image.asset._ref}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to photo ${idx + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg transition-all sm:h-14 sm:w-20 ${
                        isActive
                          ? "opacity-100 ring-2 ring-amber"
                          : "opacity-50 hover:opacity-85"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getSanityImageUrl(image, 200, 140)}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
