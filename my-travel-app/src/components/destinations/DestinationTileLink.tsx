"use client";

import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { EASE } from "@/components/motion/primitives";
import type { SanityImageValue } from "@/sanity/queries/tours";

/** Shared row layout for destination tile rails (mobile snap row → desktop grid). */
export const DESTINATION_TILE_ROW_CLASS =
  "mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0";

export function DestinationTileLink({
  href,
  title,
  image,
  index = 0,
}: {
  href: string;
  title: string;
  image?: SanityImageValue | null;
  index?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <li className="basis-[220px] shrink-0 snap-start sm:basis-auto">
        <Link
          href={href}
          className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#efeade] shadow-[0_1px_3px_rgba(35,49,40,0.08)] transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(35,49,40,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <SanityImageFrame
            image={image ?? null}
            width={800}
            height={600}
            sizes="(max-width: 639px) 220px, (max-width: 767px) 33vw, 400px"
            className="absolute inset-0 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-3 text-[16px] leading-snug sm:p-4 sm:text-lg">
            <div className="flex h-[2.75em] items-end">
              <h3 className="line-clamp-2 w-full overflow-hidden font-serif font-semibold text-background">
                {title}
              </h3>
            </div>
          </div>
        </Link>
      </li>
    );
  }

  return (
    <m.li
      className="basis-[220px] shrink-0 snap-start sm:basis-auto"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay: Math.min(index, 5) * 0.08 }}
    >
      <Link
        href={href}
        className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#efeade] shadow-[0_1px_3px_rgba(35,49,40,0.08)] transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(35,49,40,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <SanityImageFrame
          image={image ?? null}
          width={800}
          height={600}
          sizes="(max-width: 639px) 220px, (max-width: 767px) 33vw, 400px"
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-3 text-[16px] leading-snug sm:p-4 sm:text-lg">
          <div className="flex h-[2.75em] items-end">
            <h3 className="line-clamp-2 w-full overflow-hidden font-serif font-semibold text-background">
              {title}
            </h3>
          </div>
        </div>
      </Link>
    </m.li>
  );
}
