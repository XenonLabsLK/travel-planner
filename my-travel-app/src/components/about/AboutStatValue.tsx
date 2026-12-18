"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export function AboutStatValue({
  value,
  decimals = 0,
}: {
  value: string;
  decimals?: number;
}) {
  const numeric = Number(value.replace(/[^\d.]/g, ""));
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    Number.isNaN(numeric) ? value : (0).toFixed(decimals),
  );

  useEffect(() => {
    if (!inView || reduceMotion || Number.isNaN(numeric)) return;
    const controls = animate(0, numeric, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (latest) =>
        setDisplay(
          decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest)),
        ),
    });
    return () => controls.stop();
  }, [inView, numeric, reduceMotion, decimals]);

  return <span ref={ref}>{Number.isNaN(numeric) ? value : display}</span>;
}
