"use client";

import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { heroData } from "@/data/home";
import type { HomeHeroImage } from "@/sanity/queries/homePage";
import { HeroCtaButtons } from "./HeroCtaButtons";
import { EASE, Magnetic, MaskLines } from "@/components/motion/primitives";

const MAX_HERO_IMAGES = 4;
const SLIDE_DURATION_MS = 5000;

export default function HeroSection({
  images,
}: {
  images?: HomeHeroImage[] | null;
}) {
  const slides = images?.slice(0, MAX_HERO_IMAGES) ?? [];
  const slideCount = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const currentIndex = slideCount > 0 ? activeIndex % slideCount : 0;
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const autoAdvance = !reduceMotion && slideCount > 1 && isInView;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % slideCount);
      setCycleKey((key) => key + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoAdvance, cycleKey, slideCount]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    setCycleKey((key) => key + 1);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden pt-20 pb-24 sm:pb-28 lg:pb-32"
    >
      {/* Background images: parallax wrapper + crossfade between Sanity hero photos */}
      <m.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { y: imageY }}
      >
        {slideCount > 0 ? (
          slides.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={slide._key}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={slide.url}
                  alt={isActive ? slide.alt ?? "" : ""}
                  fill
                  priority={index === 0}
                  quality={90}
                  sizes="100vw"
                  className="object-cover object-[center_24%]"
                />
              </div>
            );
          })
        ) : (
          <div className="absolute inset-0">
            <Image
              src={heroData.image.src}
              alt={heroData.image.alt}
              fill
              priority
              unoptimized
              quality={90}
              sizes="100vw"
              className="object-cover object-[center_24%]"
            />
          </div>
        )}
      </m.div>

      <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

      {/* Soft Atmospheric Gradient for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
      />

      <m.div
        className="relative z-10 w-full"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <Container>
          <div className="max-w-4xl text-white">
            <h1 className="font-[family-name:var(--font-cinzel-decorative)] text-[34px] font-[600] leading-[1.12] tracking-[1px] sm:text-5xl lg:text-[56px]">
              <MaskLines
                lines={[heroData.headlineLine1, heroData.headlineLine2]}
              />
            </h1>

            <m.p
              className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed tracking-[1px] text-white/75 sm:text-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            >
              {heroData.subheadline}
            </m.p>

            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.72 }}
            >
              <Magnetic className="mt-7 inline-block">
                <HeroCtaButtons />
              </Magnetic>
            </m.div>
          </div>
        </Container>
      </m.div>

      {/* Four-line hero indicator: fills, then crossfades to the next image */}
      {slideCount > 1 && (
        <div className="absolute right-4 bottom-5 z-20 flex w-[170px] items-center gap-2 sm:right-8 sm:bottom-8 sm:w-[220px] lg:w-[260px]">
          {slides.map((slide, index) => {
            const isActive = index === currentIndex;
            const isComplete = index < currentIndex;
            return (
              <button
                key={slide._key}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Show hero image ${index + 1} of ${slideCount}`}
                aria-current={isActive}
                className="group relative flex-1 cursor-pointer py-2"
              >
                <span className="block h-0.5 w-full overflow-hidden bg-white/35 transition-colors group-hover:bg-white/55 sm:h-[3px]">
                  {isComplete ? (
                    <span className="block h-full w-full bg-white" />
                  ) : isActive ? (
                    reduceMotion ? (
                      <span className="block h-full w-full bg-white" />
                    ) : (
                      <m.span
                        key={`fill-${currentIndex}-${cycleKey}-${isInView}`}
                        className="block h-full w-full origin-left bg-white"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: SLIDE_DURATION_MS / 1000,
                          ease: "linear",
                        }}
                      />
                    )
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex"
      >
        <m.div
          className="flex flex-col items-center gap-2 text-white/70"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <span className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase">
            Scroll
          </span>
          <span className="hero-scroll-drip h-10 w-px bg-white/25" />
        </m.div>
      </div>
    </section>
  );
}
