"use client";

import Image from "next/image";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArchPhotoFrame } from "@/components/ui/ArchPhotoFrame";
import { Container } from "@/components/ui/Container";
import { EASE, MaskWords, RevealBlur } from "@/components/motion/primitives";

type DestinationsHeroProps = {
  backgroundImageUrl: string | null;
  heroImageUrl: string | null;
  secondaryHeroImageUrl: string | null;
  heroImageAlt: string;
  secondaryHeroImageAlt: string;
  title: string;
  introduction: string;
};

/**
 * Destinations hero with the same motion language as the tours hero:
 * the background media parallaxes while copy lifts and fades on scroll,
 * the headline rises word-by-word and the intro blur-reveals.
 */
export function DestinationsHero({
  backgroundImageUrl,
  heroImageUrl,
  secondaryHeroImageUrl,
  heroImageAlt,
  secondaryHeroImageAlt,
  title,
  introduction,
}: DestinationsHeroProps) {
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
      aria-labelledby="destinations-hero-heading"
      className="relative min-h-screen overflow-hidden bg-forest text-white md:h-svh md:min-h-0"
    >
      {backgroundImageUrl ? (
        <m.div
          aria-hidden="true"
          className="absolute inset-0"
          style={reduceMotion ? undefined : { y: mediaY }}
        >
          <Image
            src={backgroundImageUrl}
            alt=""
            fill
            preload
            unoptimized
            sizes="100vw"
            className="object-cover object-[65%_90%] sm:object-[65%_80%]"
          />
        </m.div>
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10"
      />
      <Container className="relative z-10 flex min-h-screen flex-col justify-end gap-2 pt-36 pb-12 sm:gap-4 sm:pt-40 md:grid md:h-full md:min-h-0 md:grid-cols-[0.85fr_1.15fr] md:items-end md:gap-10 md:pt-28">
        <m.div
          className="ml-auto max-w-xl text-right md:ml-0 md:text-left"
          style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <h1
            id="destinations-hero-heading"
            className="font-serif text-[clamp(2.75rem,7vw,5.25rem)] leading-[1.02] font-medium tracking-[-0.025em]"
          >
            <MaskWords text={title} />
          </h1>
          <RevealBlur delay={0.3}>
            <p className="mt-5 max-w-xl font-sans text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {introduction}
            </p>
          </RevealBlur>
        </m.div>
        <m.div
          className="relative ml-auto flex min-h-[290px] w-full max-w-[560px] items-center justify-end sm:min-h-[340px] md:ml-0 md:min-h-0 md:items-end md:justify-end md:justify-self-end"
          style={reduceMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          {heroImageUrl ? (
            <m.div
              className="-mr-4 ml-auto w-[72%] max-w-[260px] sm:-mr-[18px] sm:w-[64%] sm:max-w-[300px] md:mb-10 md:-mr-3 md:ml-auto md:w-[360px] md:max-w-none"
              initial={
                reduceMotion ? false : { opacity: 0, x: 28, y: 14 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            >
              <ArchPhotoFrame
                src={heroImageUrl}
                alt={heroImageAlt}
                showTopAccent={false}
                align="right"
                frameClassName="border-[5px] border-background shadow-2xl"
              />
            </m.div>
          ) : null}
          {secondaryHeroImageUrl ? (
            <m.div
              className="absolute right-[38%] bottom-2 z-20 h-32 w-32 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:right-[30%] sm:bottom-5 sm:h-40 sm:w-40 md:right-auto md:bottom-0 md:left-[20%] md:h-44 md:w-44"
              initial={
                reduceMotion ? false : { opacity: 0, x: 22, scale: 0.9 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
            >
              <Image
                src={secondaryHeroImageUrl}
                alt={secondaryHeroImageAlt}
                fill
                sizes="(max-width: 640px) 128px, 176px"
                className="object-cover"
              />
            </m.div>
          ) : null}
        </m.div>
      </Container>
    </section>
  );
}
