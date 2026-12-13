"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { getSanityImageUrl, getSanityImageUrlNatural } from "@/sanity/image";
import type { SanityImageValue } from "@/sanity/queries/tours";

const sans = "font-[family-name:var(--font-dm-sans)]";

function GalleryTile({
  image,
  altFallback,
  onClick,
  width,
  height,
  sizes,
  className = "",
  badge,
}: {
  image: SanityImageValue;
  altFallback: string;
  onClick: () => void;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  badge?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={badge ? `View all photos (${badge})` : `View photo: ${image.alt || altFallback}`}
      className={`group relative overflow-hidden rounded-2xl bg-[#E9E5DD] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${className}`}
    >
      <SanityImageFrame
        image={image}
        width={width}
        height={height}
        sizes={sizes}
        className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15"
      />
      {badge ? (
        <div className="absolute inset-0 flex items-center justify-center bg-forest/55 backdrop-blur-[2px] transition-colors duration-300 group-hover:bg-forest/45">
          <span className={`${sans} text-sm font-semibold tracking-wide text-background sm:text-base`}>
            {badge}
          </span>
        </div>
      ) : (
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-white/90 text-forest opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </span>
      )}
    </button>
  );
}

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

  const visibleImages = images.slice(0, 5);
  const extraCount = count - visibleImages.length;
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

      {/* Bento gallery grid */}
      <div className="section-content-gap">
        {visibleImages.length === 1 ? (
          <GalleryTile
            image={visibleImages[0]}
            altFallback="Tour photo 1"
            onClick={() => setActiveIndex(0)}
            width={1600}
            height={900}
            sizes="(max-width: 1180px) 100vw, 1180px"
            className="block aspect-[16/9] w-full max-h-[560px]"
          />
        ) : null}

        {visibleImages.length === 2 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {visibleImages.map((image, index) => (
              <GalleryTile
                key={`${image.asset._ref}-${index}`}
                image={image}
                altFallback={`Tour photo ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                width={1000}
                height={750}
                sizes="(max-width: 640px) 100vw, 590px"
                className="aspect-[4/3] w-full"
              />
            ))}
          </div>
        ) : null}

        {visibleImages.length === 3 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:h-[480px] md:grid-cols-3 md:grid-rows-2">
            <GalleryTile
              image={visibleImages[0]}
              altFallback="Tour photo 1"
              onClick={() => setActiveIndex(0)}
              width={1400}
              height={960}
              sizes="(max-width: 768px) 100vw, 760px"
              className="col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto md:h-full"
            />
            {visibleImages.slice(1).map((image, idx) => (
              <GalleryTile
                key={`${image.asset._ref}-${idx + 1}`}
                image={image}
                altFallback={`Tour photo ${idx + 2}`}
                onClick={() => setActiveIndex(idx + 1)}
                width={800}
                height={600}
                sizes="(max-width: 768px) 50vw, 390px"
                className="aspect-[4/3] md:aspect-auto md:h-full"
              />
            ))}
          </div>
        ) : null}

        {visibleImages.length === 4 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:h-[500px] md:grid-cols-4 md:grid-rows-2">
            <GalleryTile
              image={visibleImages[0]}
              altFallback="Tour photo 1"
              onClick={() => setActiveIndex(0)}
              width={1200}
              height={1000}
              sizes="(max-width: 768px) 100vw, 590px"
              className="col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto md:h-full"
            />
            <GalleryTile
              image={visibleImages[1]}
              altFallback="Tour photo 2"
              onClick={() => setActiveIndex(1)}
              width={1200}
              height={600}
              sizes="(max-width: 768px) 100vw, 590px"
              className="col-span-2 aspect-[2/1] md:aspect-auto md:h-full"
            />
            {visibleImages.slice(2).map((image, idx) => (
              <GalleryTile
                key={`${image.asset._ref}-${idx + 2}`}
                image={image}
                altFallback={`Tour photo ${idx + 3}`}
                onClick={() => setActiveIndex(idx + 2)}
                width={800}
                height={600}
                sizes="(max-width: 768px) 50vw, 290px"
                className="aspect-[4/3] md:aspect-auto md:h-full"
              />
            ))}
          </div>
        ) : null}

        {visibleImages.length >= 5 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:h-[500px] md:grid-cols-4 md:grid-rows-2">
            <GalleryTile
              image={visibleImages[0]}
              altFallback="Tour photo 1"
              onClick={() => setActiveIndex(0)}
              width={1200}
              height={1000}
              sizes="(max-width: 768px) 100vw, 590px"
              className="col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto md:h-full"
            />
            {visibleImages.slice(1).map((image, idx) => {
              const photoIndex = idx + 1;
              const isLastWithMore = photoIndex === 4 && extraCount > 0;
              return (
                <GalleryTile
                  key={`${image.asset._ref}-${photoIndex}`}
                  image={image}
                  altFallback={`Tour photo ${photoIndex + 1}`}
                  onClick={() => setActiveIndex(photoIndex)}
                  width={800}
                  height={600}
                  sizes="(max-width: 768px) 50vw, 290px"
                  className="aspect-[4/3] md:aspect-auto md:h-full"
                  badge={isLastWithMore ? `+${extraCount} more` : undefined}
                />
              );
            })}
          </div>
        ) : null}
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
