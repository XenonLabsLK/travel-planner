"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/primitives";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { useMobileCardStack } from "@/components/tours/useMobileCardStack";
import { Reveal3D } from "@/components/motion/primitives";
import type { DestinationCardItem } from "@/sanity/queries/destinations";
const INITIAL_DESTINATION_COUNT = 6;
const DESTINATION_REGIONS = [
  "Ancient Cities",
  "Coastal Beaches",
  "Cultural Triangle",
  "Wildlife & National Park",
  "Hill Country",
];

function getDestinationRegions(destination: DestinationCardItem) {
  return [
    destination.primaryRegion ?? destination.region,
    ...(destination.secondaryRegions ?? []),
  ]
    .map((region) => region.trim())
    .filter(Boolean);
}

function DestinationCard({
  destination,
}: {
  destination: DestinationCardItem;
}) {
  const metaLine =
    destination.places || destination.primaryRegion || destination.region;
  const sans = "font-[family-name:var(--font-dm-sans)]";
  const titleLink = (
    <Link
      href={`/destinations/${destination.slug}`}
      className="after:absolute after:inset-0 after:z-[1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
    >
      {destination.title}
    </Link>
  );

  return (
    <article
      id={`destination-${destination.slug}`}
      aria-labelledby={`destination-${destination.slug}-heading`}
      className="group/card relative mx-auto flex h-[460px] w-full max-w-[400px] min-w-0 flex-col overflow-hidden rounded-[24px] bg-forest shadow-[0_24px_48px_-18px_rgba(35,49,40,0.16)] transition-[box-shadow,transform] duration-500 hover:-translate-y-1 hover:shadow-[0_32px_64px_-20px_rgba(35,49,40,0.3)] active:scale-[0.995] sm:h-[470px] sm:rounded-[30px] md:max-w-none lg:h-[505px] scroll-mt-28"
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <SanityImageFrame
          image={
            destination.image
              ? {
                  ...destination.image,
                  alt: destination.image.alt ?? destination.title,
                }
              : null
          }
          width={900}
          height={675}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover/card:scale-110 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
        />
        <span
          aria-hidden="true"
          className="card-hover-only absolute right-5 top-5 z-10 flex h-10 w-10 scale-75 items-center justify-center rounded-full border border-amber/40 bg-black/10 text-amber opacity-0 backdrop-blur-md transition-all duration-500 group-focus-within/card:scale-100 group-focus-within/card:opacity-100 group-hover/card:scale-100 group-hover/card:opacity-100"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </span>
        <div className="absolute inset-0 flex flex-col justify-end p-5 text-white sm:p-6 md:p-8">
          <p className={`${sans} text-[10px] tracking-[0.16em] text-white/60 uppercase`}>
            {destination.primaryRegion ?? destination.region}
          </p>
          <h3
            id={`destination-${destination.slug}-heading`}
            className="mt-1 font-serif text-2xl font-normal leading-tight tracking-tight md:text-3xl"
          >
            {titleLink}
          </h3>
          <div className="card-reveal mt-2 grid grid-rows-[1fr] transition-all duration-700 ease-out sm:grid-rows-[0fr] group-hover/card:grid-rows-[1fr] group-focus-within/card:grid-rows-[1fr]">
            <p className="line-clamp-2 overflow-hidden font-[family-name:var(--font-dm-sans)] text-sm leading-[1.6] text-white/80">
              {destination.summary}
            </p>
          </div>
          <div className={`mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-4 ${sans} text-[10px] tracking-[0.16em] text-white/60 uppercase transition-colors duration-500 group-hover/card:text-white`}>
            <span
              className="min-w-0 flex-1 line-clamp-2 whitespace-normal leading-[1.4]"
              title={metaLine}
            >
              {metaLine}
            </span>
            <span className="flex shrink-0 items-center">
              <span className="transition-colors group-hover/card:text-amber">
                Explore
              </span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DestinationsBrowser({
  destinations,
}: {
  destinations: DestinationCardItem[];
}) {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(false);
  const regions = DESTINATION_REGIONS.filter((region) =>
    destinations.some((destination) =>
      getDestinationRegions(destination).some(
        (destinationRegion) =>
          destinationRegion.toLowerCase() === region.toLowerCase(),
      ),
    ),
  );
  const matchingDestinations =
    selectedRegion === null
      ? destinations
      : destinations.filter(
          (destination) =>
            getDestinationRegions(destination).some(
              (region) => region.toLowerCase() === selectedRegion.toLowerCase(),
            ),
        );
  const visibleDestinations = showAll
    ? matchingDestinations
    : matchingDestinations.slice(0, INITIAL_DESTINATION_COUNT);
  const hasMoreDestinations =
    matchingDestinations.length > INITIAL_DESTINATION_COUNT;
  const listRef = useMobileCardStack(
    `${selectedRegion ?? "all"}:${visibleDestinations.length}`,
  );

  function selectRegion(region: string | null) {
    setSelectedRegion(region);
    setShowAll(false);
  }

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const updateHint = () => {
      const remaining = rail.scrollWidth - rail.clientWidth - rail.scrollLeft;
      setShowLeftFade(rail.scrollLeft > 8);
      setShowRightFade(remaining > 8);
    };

    updateHint();
    rail.addEventListener("scroll", updateHint, { passive: true });
    window.addEventListener("resize", updateHint);

    return () => {
      rail.removeEventListener("scroll", updateHint);
      window.removeEventListener("resize", updateHint);
    };
  }, [regions.length]);

  return (
    <>
      <nav
        id="destination-filters"
        aria-label="Browse destinations by landscape"
        className="scroll-mt-24 sm:scroll-mt-28"
      >
        <Container className="py-3 sm:py-4">
          <div className="relative -mr-4 sm:mx-0">
            <div
              ref={railRef}
              role="group"
              aria-label="Filter destinations"
              className="flex snap-x snap-mandatory flex-nowrap gap-2 overflow-x-auto overscroll-x-contain py-1 pr-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:snap-none sm:gap-2.5 sm:overflow-visible sm:px-0"
            >
            <button
              type="button"
              aria-pressed={selectedRegion === null}
              onClick={() => selectRegion(null)}
              className={`relative min-h-9 shrink-0 snap-start overflow-hidden whitespace-nowrap rounded-full border px-3.5 font-[family-name:var(--font-dm-sans)] text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:px-5 ${
                selectedRegion === null
                  ? "border-forest text-background"
                  : "border-[#E6E3DC] bg-white text-forest/70 hover:border-forest/30"
              }`}
            >
              {selectedRegion === null && (
                <m.span
                  layoutId="destination-filter-pill"
                  className="absolute inset-0 rounded-full bg-forest"
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                />
              )}
              <span className="relative z-10">All places</span>
            </button>
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                aria-pressed={selectedRegion === region}
                onClick={() => selectRegion(region)}
                className={`relative min-h-9 shrink-0 snap-start overflow-hidden whitespace-nowrap rounded-full border px-3.5 font-[family-name:var(--font-dm-sans)] text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:px-5 ${
                  selectedRegion === region
                    ? "border-forest text-background"
                    : "border-[#E6E3DC] bg-white text-forest/70 hover:border-forest/30"
                }`}
              >
                {selectedRegion === region && (
                  <m.span
                    layoutId="destination-filter-pill"
                    className="absolute inset-0 rounded-full bg-forest"
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{region}</span>
              </button>
            ))}
            </div>
            {showLeftFade ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-14 bg-gradient-to-r from-background via-background/85 to-transparent"
              />
            ) : null}
            {showRightFade ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-1 flex items-center bg-gradient-to-l from-background via-background/90 to-transparent pl-12 pr-2 sm:bottom-0 sm:pr-0"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-forest shadow-sm ring-1 ring-[#E6E3DC] motion-safe:animate-[filter-hint-nudge_1.6s_ease-in-out_infinite] sm:hidden">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </span>
              </div>
            ) : null}
          </div>
        </Container>
      </nav>

      <section
        id="destinations"
        aria-label="Destinations"
        className="scroll-mt-24 pt-4 pb-10 sm:scroll-mt-28 sm:pt-5 sm:pb-20 lg:pt-6 lg:pb-24"
      >
        <Container>
          {visibleDestinations.length > 0 ? (
            <ul
              ref={listRef}
              id="destination-grid"
              className="block list-none p-0 sm:grid sm:grid-cols-1 sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {visibleDestinations.map((destination, index) => (
                <li
                  key={destination._id}
                  data-stack-item
                  className="sticky top-24 mb-6 min-w-0 sm:static sm:mb-0 sm:h-full sm:w-full motion-reduce:static"
                >
                  <div
                    data-stack-inner
                    className="h-full origin-top transition-transform duration-200 ease-out motion-reduce:transition-none"
                  >
                    <Reveal3D delay={(index % 3) * 0.06} className="h-full">
                      <DestinationCard destination={destination} />
                    </Reveal3D>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-sans text-base text-forest/70">
              No destinations are published yet. Add and publish destinations
              in Sanity to show them here.
            </p>
          )}

          {hasMoreDestinations ? (
            <div className="mt-[58px] py-5">
              <div className="mx-auto max-w-[920px] px-1 text-center">
                <p className="font-[family-name:var(--font-dm-sans)] text-xs text-forest/60">
                  Viewing {visibleDestinations.length} of{" "}
                  {matchingDestinations.length} destinations
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    aria-controls="destination-grid"
                    aria-expanded={showAll}
                    onClick={() => setShowAll((expanded) => !expanded)}
                    className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full border border-[#D8D1C3] bg-white px-6 font-[family-name:var(--font-dm-sans)] text-xs font-semibold text-forest transition-colors hover:bg-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    {showAll ? "Show Less Destinations" : "Find More Destinations"}
                    <span aria-hidden="true">{showAll ? "↑" : "↓"}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
