"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EASE, MaskWords, RevealBlur } from "@/components/motion/primitives";

type DestinationHeroProps = {
  desktopImageUrl: string | null;
  mobileImageUrl: string | null;
  desktopImageSrcSet: string | null;
  mobileImageSrcSet: string | null;
  imageAlt: string;
  lqip: string | null;
  regionLabel: string;
  headline: string;
  summary: string;
};

/**
 * Full-screen destination detail hero with the same motion language as the
 * destinations/tours hero: the image settles in and parallaxes on scroll while
 * the copy lifts and fades, with word-mask and blur reveals on the headline.
 */
export function DestinationHero({
  desktopImageUrl,
  mobileImageUrl,
  desktopImageSrcSet,
  mobileImageSrcSet,
  imageAlt,
  lqip,
  regionLabel,
  headline,
  summary,
}: DestinationHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const copyY = useTransform(scrollYProgress, [0, 0.7], [0, -60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="destination-heading"
      className="relative flex h-svh min-h-[560px] w-full items-end overflow-hidden bg-forest"
    >
      {desktopImageUrl ? (
        <m.div
          className="absolute inset-0"
          style={
            reduceMotion
              ? lqip
                ? {
                    backgroundImage: `url("${lqip}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : undefined
              : {
                  y: mediaY,
                  ...(lqip
                    ? {
                        backgroundImage: `url("${lqip}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : {}),
                }
          }
        >
          <m.div
            className="absolute inset-0"
            initial={reduceMotion ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: EASE }}
          >
            <picture className="absolute inset-0 block size-full">
              <source
                media="(min-width: 640px)"
                srcSet={desktopImageSrcSet ?? desktopImageUrl ?? undefined}
                sizes="100vw"
              />
              <img
                src={mobileImageUrl ?? desktopImageUrl ?? undefined}
                srcSet={mobileImageSrcSet ?? undefined}
                sizes="100vw"
                alt={imageAlt}
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover"
              />
            </picture>
          </m.div>
        </m.div>
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent sm:bg-[linear-gradient(180deg,rgba(22,31,25,0.28)_0%,rgba(22,31,25,0.12)_40%,rgba(20,28,23,0.86)_100%)]"
      />
      <m.div
        className="relative z-10 mx-auto w-full max-w-[1213px] px-5 pb-28 text-background sm:px-8 sm:pb-20 lg:pb-24"
        style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <m.p
          className="flex items-center gap-1.5 font-[family-name:var(--font-dm-sans)] text-sm font-medium tracking-wide text-background/85 sm:gap-2 sm:text-base"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <svg
            aria-hidden="true"
            className="size-4 shrink-0 sm:size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {regionLabel}
        </m.p>
        <h1
          id="destination-heading"
          className="mt-2 max-w-3xl font-[family-name:var(--font-cinzel-decorative)] text-3xl leading-[1.15] font-bold sm:mt-2 sm:text-4xl sm:leading-[1.1] lg:text-[56px]"
        >
          <MaskWords text={headline} delay={0.05} />
        </h1>
        <RevealBlur delay={0.22}>
          <p className="mt-3 max-w-[740px] font-[family-name:var(--font-dm-sans)] text-base leading-6 text-background/90 sm:mt-4 sm:text-lg sm:leading-7 lg:text-[20px] lg:leading-[1.5]">
            {summary}
          </p>
        </RevealBlur>
      </m.div>
    </section>
  );
}
