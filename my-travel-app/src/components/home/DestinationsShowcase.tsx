"use client";

import Image from "next/image";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/sanity/client";
import type { DestinationCardItem } from "@/sanity/queries/destinations";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/primitives";

const builder = createImageUrlBuilder(client);

function urlFor(source: NonNullable<DestinationCardItem["image"]>) {
  return builder.image(source);
}

function destinationHref(item: DestinationCardItem) {
  return item.slug ? `/destinations/${item.slug}` : "/destinations";
}

/** Tracks image loading; also handles images already cached before hydration. */
function useImageLoaded() {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return { ref, loaded, onLoad: () => setLoaded(true) };
}

function Shimmer({ staticFallback }: { staticFallback: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 ${
        staticFallback
          ? "bg-border/40"
          : "animate-[shimmer_1.6s_linear_infinite] bg-[linear-gradient(110deg,#e8e3d8_8%,#f7f4ec_18%,#e8e3d8_33%)] bg-[length:200%_100%]"
      }`}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Tablet / mobile: sticky stacking deck                                      */
/* -------------------------------------------------------------------------- */

function DestinationCard({ item }: { item: DestinationCardItem }) {
  const href = destinationHref(item);
  const imageUrl = item.image
    ? urlFor(item.image).width(1000).height(800).quality(85).auto("format").url()
    : null;

  return (
    <article className="group relative overflow-hidden rounded-[24px] border border-border/50 bg-forest shadow-[var(--shadow-card)]">
      <Link
        href={href}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
      >
        <div className="relative aspect-[4/3] w-full sm:aspect-[4/3.2]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={item.image?.alt || item.title}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-background/60">
              No image available
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 text-background sm:p-7">
            <span className="font-sans text-[10px] font-semibold tracking-[0.14em] text-amber uppercase sm:text-[11px]">
              {item.region}
            </span>

            <h3 className="mt-1.5 font-serif text-[24px] font-normal leading-[1.15] sm:text-[30px]">
              {item.title}
            </h3>

            <p className="mt-2 line-clamp-2 max-w-[44ch] font-sans text-[13.5px] leading-[1.55] text-background/80 sm:text-[14.5px]">
              {item.summary}
            </p>

            <span className="mt-3 inline-flex items-center gap-2 border-b border-amber/70 pb-0.5 font-sans text-[13px] font-medium sm:mt-4 sm:text-[14px]">
              Explore the place
              <span
                aria-hidden="true"
                className="text-amber transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function StackCard({
  item,
  index,
  total,
  progress,
}: {
  item: DestinationCardItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Cards deeper in the stack shrink as later cards slide over them.
  const targetScale = 1 - (total - index - 1) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="sticky pb-[12vh]" style={{ top: 96 + index * 16 }}>
      <motion.div
        className="mx-auto w-full max-w-[560px]"
        style={{ scale, transformOrigin: "top center" }}
      >
        <DestinationCard item={item} />
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Desktop: classic 3-card editorial grid with shimmer loading                */
/* -------------------------------------------------------------------------- */

function GridCard({
  item,
  index,
}: {
  item: DestinationCardItem;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const { ref, loaded, onLoad } = useImageLoaded();
  const href = destinationHref(item);

  // Card 0: Tall Arch | Card 1: Medium Rounded | Card 2: Tall Rounded
  const frameStyle =
    index === 0
      ? "aspect-[3/3.65] rounded-t-full rounded-b-[14px]"
      : index === 1
        ? "aspect-[3/3.25] rounded-[14px]"
        : "aspect-[3/3.65] rounded-[14px]";

  const imageUrl = item.image
    ? urlFor(item.image).width(800).height(980).quality(85).auto("format").url()
    : null;

  return (
    <article className="group flex h-full flex-col">
      {/* Image Frame */}
      <Link
        href={href}
        className={`relative mt-auto block w-full overflow-hidden bg-border/40 ${frameStyle}`}
      >
        {imageUrl && !loaded && (
          <Shimmer staticFallback={Boolean(reduceMotion)} />
        )}

        {imageUrl ? (
          <Image
            ref={ref}
            src={imageUrl}
            alt={item.image?.alt || item.title}
            fill
            unoptimized
            sizes="(max-width: 1024px) 0px, 33vw"
            onLoad={onLoad}
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              loaded ? "scale-100 opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-text/50">
            No image available
          </div>
        )}
      </Link>

      {/* Text & CTA Block */}
      <div className="flex flex-col pt-6 lg:min-h-[215px]">
        <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-amber uppercase">
          {item.region}
        </span>

        <h3 className="mt-2 font-serif text-[28px] font-normal leading-[1.2] text-forest sm:text-[31px]">
          <Link href={href} className="transition-colors hover:text-amber">
            {item.title}
          </Link>
        </h3>

        <p className="mt-3 font-sans text-[15.5px] leading-[1.62] text-text/75">
          {item.summary}
        </p>

        <div className="mt-auto pt-6">
          <Link
            href={href}
            className="inline-flex items-center gap-2 border-b border-[#FF8000]/70 pb-0.5 text-[14px] font-medium leading-tight text-black transition-colors hover:border-[#FF8000]"
          >
            <span>Explore the place</span>
            <span
              aria-hidden="true"
              className="font-semibold leading-none text-[#FF8000] transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function ClassicGrid({ destinations }: { destinations: DestinationCardItem[] }) {
  return (
    <div className="mt-12 hidden lg:grid lg:grid-cols-3 lg:items-stretch lg:gap-9">
      {destinations.map((item, index) => (
        <Reveal key={item._id} delay={index * 0.08} className="h-full">
          <GridCard item={item} index={index} />
        </Reveal>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Entry point                                                                */
/* -------------------------------------------------------------------------- */

export function DestinationsShowcase({
  destinations,
}: {
  destinations: DestinationCardItem[];
}) {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  if (destinations.length === 0) return null;

  if (reduceMotion) {
    return (
      <div className="flex flex-col gap-10">
        {destinations.map((item) => (
          <DestinationCard key={item._id} item={item} />
        ))}
      </div>
    );
  }

  return (
    <>
      {/* Tablet / mobile: sticky stacking deck */}
      <div ref={stackRef} className="relative mt-10 lg:hidden sm:mt-12">
        {destinations.map((item, index) => (
          <StackCard
            key={item._id}
            item={item}
            index={index}
            total={destinations.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      {/* Desktop: classic editorial grid */}
      <ClassicGrid destinations={destinations} />
    </>
  );
}
