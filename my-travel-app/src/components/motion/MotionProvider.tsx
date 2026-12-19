"use client";

import { LazyMotion, domMax } from "motion/react";
import type { ReactNode } from "react";

/**
 * Ships Motion features used by the site (animations + drag/pan gestures)
 * instead of the full eager bundle. Components use `m` from motion/react.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={domMax}>{children}</LazyMotion>;
}
