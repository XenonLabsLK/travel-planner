"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { heroData } from "@/data/home";
import { HeroCtaButtons } from "./HeroCtaButtons";
import { EASE, Magnetic, MaskLines } from "@/components/motion/primitives";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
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
      {/* Background image: parallax wrapper + CSS Ken Burns settle */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={reduceMotion ? undefined : { y: imageY }}
      >
        <div className="hero-media-zoom absolute inset-0">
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
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-black/30" />

      {/* Soft Atmospheric Gradient for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
      />

      <motion.div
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

            <motion.p
              className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed tracking-[1px] text-white/75 sm:text-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
            >
              {heroData.subheadline}
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.72 }}
            >
              <Magnetic className="mt-7 inline-block">
                <HeroCtaButtons />
              </Magnetic>
            </motion.div>
          </div>
        </Container>
      </motion.div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex"
      >
        <motion.div
          className="flex flex-col items-center gap-2 text-white/70"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <span className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase">
            Scroll
          </span>
          <span className="hero-scroll-drip h-10 w-px bg-white/25" />
        </motion.div>
      </div>
    </section>
  );
}
