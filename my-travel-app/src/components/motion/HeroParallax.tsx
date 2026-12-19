"use client";

import { useRef, type ReactNode } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Full-bleed hero whose media parallaxes while the copy fades, lifts and
 * blurs out as the page scrolls past it.
 */
export function HeroParallax({
  media,
  children,
}: {
  media: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const copyY = useTransform(scrollYProgress, [0, 0.7], [0, -60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <div
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden bg-forest text-white"
    >
      <m.div
        aria-hidden="true"
        className="absolute inset-0"
        style={reduceMotion ? undefined : { y: mediaY }}
      >
        {media}
      </m.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
      />

      <m.div
        className="relative z-10"
        style={
          reduceMotion
            ? undefined
            : {
                y: copyY,
                opacity: copyOpacity,
              }
        }
      >
        <div className="mx-auto flex min-h-[100svh] w-full max-w-[1240px] flex-col justify-end px-5 pt-28 pb-10 sm:px-8 sm:pb-14 lg:px-6 lg:pb-20">
          {children}
        </div>
      </m.div>
    </div>
  );
}
