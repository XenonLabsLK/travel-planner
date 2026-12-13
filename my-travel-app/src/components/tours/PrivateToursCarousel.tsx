"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/sanity/client";
import type { HomeTourCarouselItem } from "@/sanity/queries/tours";

const builder = createImageUrlBuilder(client);

interface PrivateToursCarouselProps {
  tours: HomeTourCarouselItem[];
  autoPlayMs?: number;
}

export function PrivateToursCarousel({
  tours,
  autoPlayMs = 4500,
}: PrivateToursCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = tours.length;

  useEffect(() => {
    if (count <= 1 || isPaused || !autoPlayMs) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [count, isPaused, autoPlayMs]);

  if (count === 0) return null;

  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  const prevTour = tours[prevIndex];
  const activeTour = tours[activeIndex];
  const nextTour = tours[nextIndex];

  const getImg = (tour: HomeTourCarouselItem, w: number, h: number) =>
    tour.image
      ? builder.image(tour.image).width(w).height(h).quality(85).auto("format").url()
      : null;

  const prevImg = getImg(prevTour, 450, 520);
  const activeImg = getImg(activeTour, 800, 920);
  const nextImg = getImg(nextTour, 450, 520);
  const activeImage = activeImg ? (
    <Image
      key={activeTour._id}
      src={activeImg}
      alt={activeTour.image?.alt || activeTour.title}
      fill
      priority
      sizes="(max-width: 768px) 85vw, 360px"
      className="object-cover transition-all duration-700 ease-out"
    />
  ) : null;

  return (
    <div
      className="mt-8 sm:mt-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
     {/* 3 Fixed Frames: Left Small | Center Arch | Right Small */}
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-6 px-6 md:grid-cols-[1fr_1.45fr_1fr] md:gap-8">
        {/* LEFT FIXED FRAME (Previous Tour) */}
        <button
          type="button"
          onClick={() => setActiveIndex(prevIndex)}
          aria-label={`Show previous tour: ${prevTour.title}`}
          className="group relative mx-auto hidden w-full max-w-[175px] lg:max-w-[190px] cursor-pointer flex-col items-center text-center md:flex"
        >
          <div className="relative aspect-[3/3.45] w-full overflow-hidden rounded-[14px] bg-border/30">
            {prevImg && (
              <Image
                key={prevTour._id}
                src={prevImg}
                alt={prevTour.image?.alt || prevTour.title}
                fill
                unoptimized
                sizes="200px"
                className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/35 to-transparent" />
          </div>

          <div className="mt-4 opacity-55 transition-opacity group-hover:opacity-85">
            <p className="line-clamp-1 font-serif text-[15.5px] font-normal text-forest">
              {prevTour.homeSubtitle || prevTour.title}
            </p>
            <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-[1.45] text-text/70">
              {prevTour.summary}
            </p>
          </div>
        </button>

        {/* CENTER FIXED ARCH FRAME (Active Featured Tour) */}
        <div className="mx-auto flex w-full max-w-[330px] lg:max-w-[360px] flex-col items-center text-center">
          <div className="relative aspect-[3/3.35] w-full overflow-hidden rounded-t-full rounded-b-[4px] bg-border/30">
            {activeImg && (
              <Image
                key={activeTour._id}
                src={activeImg}
                alt={activeTour.image?.alt || activeTour.title}
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 85vw, 360px"
                className="object-cover transition-all duration-700 ease-out"
              />
            )}
          </div>

          <div className="mt-5 min-h-[105px] transition-opacity duration-500">
            <h3 className="mx-auto max-w-[440px] line-clamp-2 font-serif text-[26px] sm:text-[30px] font-normal leading-[1.2] text-forest">
              {activeTour.slug ? (
                <Link
                  href={`/tours/${activeTour.slug}`}
                  className="transition-colors hover:text-[#E8832A]"
                >
                  {activeTour.homeSubtitle || activeTour.title}
                </Link>
              ) : (
                activeTour.homeSubtitle || activeTour.title
              )}
            </h3>

            <p className="mx-auto mt-2.5 max-w-[380px] font-sans text-[14.5px] sm:text-[15px] leading-[1.55] text-text/75 line-clamp-2">
              {activeTour.summary}
            </p>
          </div>

          {/* Mobile Dots */}
          <div className="mt-3 flex items-center gap-2 md:hidden">
            {tours.map((t, idx) => (
              <button
                key={t._id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${t.title}`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-6 bg-[#E8832A]"
                    : "w-2 bg-text/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT FIXED FRAME (Next Tour) */}
        <button
          type="button"
          onClick={() => setActiveIndex(nextIndex)}
          aria-label={`Show next tour: ${nextTour.title}`}
          className="group relative mx-auto hidden w-full max-w-[175px] lg:max-w-[190px] cursor-pointer flex-col items-center text-center md:flex"
        >
          <div className="relative aspect-[3/3.45] w-full overflow-hidden rounded-[14px] bg-border/30">
            {nextImg && (
              <Image
                key={nextTour._id}
                src={nextImg}
                alt={nextTour.image?.alt || nextTour.title}
                fill
                unoptimized
                sizes="200px"
                className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-background via-background/35 to-transparent" />
          </div>

          <div className="mt-4 opacity-55 transition-opacity group-hover:opacity-85">
            <p className="line-clamp-1 font-serif text-[15.5px] font-normal text-forest">
              {nextTour.homeSubtitle || nextTour.title}
            </p>
            <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-[1.45] text-text/70">
              {nextTour.summary}
            </p>
          </div>
        </button>
      </div>

      
    </div>
  );
}