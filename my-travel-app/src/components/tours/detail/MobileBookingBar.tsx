"use client";

import { useEffect, useState } from "react";
import { TourIcon } from "@/components/tours/detail/TourIcon";

const sans = "font-[family-name:var(--font-dm-sans)]";

/**
 * Fixed mobile booking bar with the original styling: price on the left,
 * amber Book/Enquire button on the right.
 *
 * It is visible from the moment the page loads and hides as soon as the page
 * footer enters the viewport, so it never covers the footer.
 */
export function MobileBookingBar({
  price,
  bookHref,
  enquireHref,
}: {
  price: string | null;
  bookHref: string;
  enquireHref: string;
}) {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    // The page footer is a direct child of <body>. Review cards also render
    // <footer> elements, so a scoped selector is required.
    const footer = document.body.querySelector(":scope > footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (footerVisible) return null;

  const ctaHref = price ? bookHref : enquireHref;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-border bg-white/95 px-5 pt-3 pb-[calc(0.75rem_+_env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <p className="min-w-0 leading-tight">
        {price ? (
          <>
            <span
              className={`block ${sans} text-[10px] font-medium uppercase tracking-[0.1em] text-forest/55`}
            >
              From
            </span>
            <span className="font-serif text-xl font-semibold">{price}</span>
            <span className={`ml-1 ${sans} text-xs text-forest/60`}>
              per person
            </span>
          </>
        ) : (
          <span className="font-serif text-xl font-semibold">
            Price on request
          </span>
        )}
      </p>
      <a
        href={ctaHref}
        target={ctaHref.startsWith("http") ? "_blank" : undefined}
        rel={ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
        className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-amber px-6 whitespace-nowrap ${sans} text-sm font-semibold text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
      >
        <TourIcon name={price ? "calendar" : "beach"} />
        {price ? "Book This Tour" : "Enquire Now"}
      </a>
    </div>
  );
}
