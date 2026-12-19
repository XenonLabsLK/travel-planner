"use client";

import { m, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { EASE } from "@/components/motion/primitives";

const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

export function ContactSplitSection({
  left,
  right,
}: {
  left: ReactNode;
  right: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    setMounted(true);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (reduceMotion || !mounted) {
    return (
      <>
        <div className="lg:col-span-7">{left}</div>
        <div className="lg:col-span-5">{right}</div>
      </>
    );
  }

  // Desktop: columns meet from left/right. Mobile/tablet: same vertical flow.
  const leftInitial = isDesktop
    ? { opacity: 0, x: -36, y: 0 }
    : { opacity: 0, x: 0, y: 24 };
  const rightInitial = isDesktop
    ? { opacity: 0, x: 36, y: 0 }
    : { opacity: 0, x: 0, y: 24 };

  return (
    <>
      <m.div
        key={isDesktop ? "split-left-desktop" : "split-left-stack"}
        className="lg:col-span-7"
        initial={leftInitial}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {left}
      </m.div>
      <m.div
        key={isDesktop ? "split-right-desktop" : "split-right-stack"}
        className="lg:col-span-5"
        initial={rightInitial}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, ease: EASE, delay: isDesktop ? 0.12 : 0 }}
      >
        {right}
      </m.div>
    </>
  );
}
