"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Lenis smooth scrolling for the whole app.
 *
 * - Disabled entirely under prefers-reduced-motion (children render as-is).
 * - Re-measures on route change.
 * - Listens for the "twp:scroll-lock" custom event (dispatched by Header when
 *   the mobile menu opens) so the page behind the menu cannot scroll.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  // Native touch momentum scrolling is smoother than Lenis on phones/tablets,
  // so only enable it for mouse/trackpad devices.
  const [enableSmooth, setEnableSmooth] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnableSmooth(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    lenisRef.current?.lenis?.resize();
  }, [pathname]);

  useEffect(() => {
    const handleLock = (event: Event) => {
      const locked = (event as CustomEvent<boolean>).detail;
      const lenis = lenisRef.current?.lenis;
      if (!lenis) return;
      if (locked) lenis.stop();
      else lenis.start();
    };
    const handleScrollTo = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const target = document.getElementById(id);
      if (!target) return;
      const lenis = lenisRef.current?.lenis;
      if (lenis) lenis.scrollTo(target, { offset: -8, duration: 1.4 });
      else target.scrollIntoView();
    };
    const handleScrollToY = (event: Event) => {
      const y = (event as CustomEvent<number>).detail;
      const lenis = lenisRef.current?.lenis;
      if (lenis) lenis.scrollTo(y, { duration: 1.1 });
      else window.scrollTo({ top: y });
    };
    document.addEventListener("twp:scroll-lock", handleLock);
    document.addEventListener("twp:scroll-to", handleScrollTo);
    document.addEventListener("twp:scroll-to-y", handleScrollToY);
    return () => {
      document.removeEventListener("twp:scroll-lock", handleLock);
      document.removeEventListener("twp:scroll-to", handleScrollTo);
      document.removeEventListener("twp:scroll-to-y", handleScrollToY);
    };
  }, []);

  if (reduceMotion || !enableSmooth) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ lerp: 0.15, smoothWheel: true, anchors: true, overscroll: false }}
    >
      {children}
    </ReactLenis>
  );
}
