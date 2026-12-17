"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/sanity/client";
import type { HomeTourCarouselItem } from "@/sanity/queries/tours";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { EASE } from "@/components/motion/primitives";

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
  const [isDesktop, setIsDesktop] = useState(false);
  const reduceMotion = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const lastIndexRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "end start"],
  });
  const frameScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  const { scrollYProgress: pinProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const count = tours.length;

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Keep the hysteresis reference in sync with non-scroll changes (clicks, autoplay, drag).
  useEffect(() => {
    lastIndexRef.current = activeIndex;
  }, [activeIndex]);

  // While pinned on desktop, scrolling steps through the tours. Only swap once the
  // scroll has moved well past the midpoint so cards don't flicker at boundaries.
  useMotionValueEvent(pinProgress, "change", (latest) => {
    if (!isDesktop || reduceMotion || count <= 1) return;
    const position = latest * (count - 1);
    const current = lastIndexRef.current;
    if (Math.abs(position - current) < 0.6) return;
    const next = Math.min(count - 1, Math.max(0, Math.round(position)));
    lastIndexRef.current = next;
    setActiveIndex(next);
  });

  useEffect(() => {
    // Autoplay only when the section is not pinned (mobile/tablet).
    if (isDesktop || count <= 1 || isPaused || !autoPlayMs) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [count, isPaused, autoPlayMs, isDesktop]);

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
  const nextImg = getImg(nextTour, 450, 520);

  // Step one tour at a time in either direction. When the section is pinned,
  // the page scroll follows so the scroll-linked index doesn't snap back.
  const stepTo = (target: number) => {
    const next = ((target % count) + count) % count;
    setActiveIndex(next);
    if (isDesktop && !reduceMotion && sceneRef.current) {
      const scene = sceneRef.current;
      const top = scene.getBoundingClientRect().top + window.scrollY;
      const pinDistance = Math.max(0, scene.offsetHeight - window.innerHeight);
      const y =
        count > 1 ? top + (next / (count - 1)) * pinDistance : top;
      document.dispatchEvent(
        new CustomEvent("twp:scroll-to-y", { detail: y }),
      );
    }
  };

  return (
    <div
      ref={sceneRef}
      className={`mt-8 sm:mt-10 ${reduceMotion ? "" : "lg:h-[calc(100vh+var(--tours-scroll))]"}`}
      style={
        { "--tours-scroll": `${Math.max(count - 1, 1) * 45}vh` } as CSSProperties
      }
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={
          reduceMotion
            ? ""
            : "lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center"
        }
      >
        {/* 3 Fixed Frames: Left Small | Center Arch | Right Small */}
        <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-6 px-6 md:grid-cols-[1fr_1.45fr_1fr] md:gap-8">
          {/* LEFT FIXED FRAME (Previous Tour) */}
          <motion.button
            type="button"
            onClick={() => stepTo(prevIndex)}
            aria-label={`Show previous tour: ${prevTour.title}`}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="group relative mx-auto hidden w-full max-w-[175px] cursor-pointer flex-col items-center text-center md:flex lg:max-w-[190px]"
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
          </motion.button>

          {/* CENTER FIXED ARCH FRAME (Active Featured Tour) */}
          <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center text-center md:max-w-[330px] lg:max-w-[360px]">
            <motion.div
              className="relative aspect-[3/3.35] w-full overflow-hidden rounded-t-full rounded-b-[4px] bg-border/30"
              style={reduceMotion ? undefined : { scale: frameScale }}
              whileDrag={reduceMotion ? undefined : { scale: 0.98 }}
              drag={isDesktop || reduceMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) stepTo(nextIndex);
                else if (info.offset.x > 50) stepTo(prevIndex);
              }}
            >
              {/* Every tour image stays mounted; the active one crossfades in. */}
              {tours.map((tour, index) => {
                const image = getImg(tour, 800, 920);
                if (!image) return null;
                const isActive = index === activeIndex;
                return (
                  <motion.div
                    key={tour._id}
                    className="absolute inset-0 will-change-transform"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.04,
                    }}
                    transition={{ duration: 0.45, ease: EASE }}
                    aria-hidden={!isActive}
                  >
                    <Image
                      src={image}
                      alt={tour.image?.alt || tour.title}
                      fill
                      unoptimized
                      loading="eager"
                      sizes="(max-width: 768px) 85vw, 360px"
                      className="object-cover"
                    />
                  </motion.div>
                );
              })}

              {!isDesktop && !isPaused && count > 1 && !reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left bg-amber"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: autoPlayMs / 1000, ease: "linear" }}
                />
              )}
            </motion.div>

            <motion.div
              key={activeTour._id}
              className="mt-5 min-h-[105px]"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <h3 className="mx-auto max-w-[440px] line-clamp-2 font-serif text-[24px] font-normal leading-[1.2] text-forest sm:text-[30px]">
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

              <p className="mx-auto mt-2.5 line-clamp-2 max-w-[380px] font-sans text-[14.5px] leading-[1.55] text-text/75 sm:text-[15px]">
                {activeTour.summary}
              </p>
            </motion.div>

            {/* Step controls: one tour at a time, either direction */}
            <div className="mt-1 flex max-w-full flex-wrap items-center justify-center gap-1">
              <button
                type="button"
                onClick={() => stepTo(prevIndex)}
                aria-label="Previous tour"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-forest/60 transition-colors hover:bg-forest/5 hover:text-forest active:scale-95"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div className="flex max-w-[calc(100%-6rem)] items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
                {tours.map((t, idx) => (
                  <button
                    key={t._id}
                    type="button"
                    onClick={() => stepTo(idx)}
                    aria-label={`View ${t.title}`}
                    className="group flex h-11 w-11 items-center justify-center"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-6 bg-[#E8832A]"
                          : "w-2 bg-text/25 group-hover:bg-text/45"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => stepTo(nextIndex)}
                aria-label="Next tour"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-forest/60 transition-colors hover:bg-forest/5 hover:text-forest active:scale-95"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            <p className="sr-only" aria-live="polite">
              Showing tour {activeIndex + 1} of {count}: {activeTour.title}
            </p>
          </div>

          {/* RIGHT FIXED FRAME (Next Tour) */}
          <motion.button
            type="button"
            onClick={() => stepTo(nextIndex)}
            aria-label={`Show next tour: ${nextTour.title}`}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="group relative mx-auto hidden w-full max-w-[175px] cursor-pointer flex-col items-center text-center md:flex lg:max-w-[190px]"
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
          </motion.button>
        </div>

        {/* Desktop scroll progress through the listed tours */}
        <div className="mx-auto mt-10 hidden w-full max-w-[360px] px-6 lg:block">
          <div className="h-px w-full bg-border">
            <motion.div
              className="h-px origin-left bg-[#E8832A]"
              style={{ scaleX: reduceMotion ? 1 : pinProgress }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
