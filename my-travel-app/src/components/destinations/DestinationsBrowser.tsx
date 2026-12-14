"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { useMobileCardStack } from "@/components/tours/useMobileCardStack";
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

  return (
    <article
      id={`destination-${destination.slug}`}
      aria-labelledby={`destination-${destination.slug}-heading`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#E6E3DC] bg-white shadow-[0_1px_2px_rgba(35,49,40,0.06)] scroll-mt-28"
    >
      <div className="relative aspect-[1.62] shrink-0 overflow-hidden">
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
          height={556}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          id={`destination-${destination.slug}-heading`}
          className="line-clamp-2 min-h-[2.44em] font-serif text-[23px] leading-[1.22] font-semibold text-forest"
        >
          {destination.title}
        </h3>
        <p
          className={`mt-[5px] line-clamp-3 min-h-[72px] ${sans} text-sm leading-6 text-forest/70`}
        >
          {destination.summary}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#EAE7E1] pt-5">
          <div
            className={`flex min-h-[2.875rem] min-w-0 flex-col justify-center ${sans} text-[13px] leading-6 font-medium text-forest/80`}
          >
            {metaLine ? (
              <p className="flex min-w-0 items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-amber"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="min-w-0 truncate" title={metaLine}>
                  {metaLine}
                </span>
              </p>
            ) : null}
          </div>
          <Link
            href={`/destinations/${destination.slug}`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-amber px-6 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Explore the place
          </Link>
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
      <nav aria-label="Browse destinations by landscape">
        <Container className="py-3 sm:py-4">
          <div className="relative -mx-4 sm:mx-0">
            <div
              ref={railRef}
              role="group"
              aria-label="Filter destinations"
              className="flex snap-x snap-mandatory flex-nowrap gap-2 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-center sm:snap-none sm:gap-2.5 sm:overflow-visible sm:px-0"
            >
            <button
              type="button"
              aria-pressed={selectedRegion === null}
              onClick={() => selectRegion(null)}
              className={`min-h-9 shrink-0 snap-start whitespace-nowrap rounded-full border px-3.5 font-[family-name:var(--font-dm-sans)] text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:px-5 ${
                selectedRegion === null
                  ? "border-forest bg-forest text-background"
                  : "border-[#E6E3DC] bg-white text-forest/70 hover:border-forest/30"
              }`}
            >
              All places
            </button>
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                aria-pressed={selectedRegion === region}
                onClick={() => selectRegion(region)}
                className={`min-h-9 shrink-0 snap-start whitespace-nowrap rounded-full border px-3.5 font-[family-name:var(--font-dm-sans)] text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:px-5 ${
                  selectedRegion === region
                    ? "border-forest bg-forest text-background"
                    : "border-[#E6E3DC] bg-white text-forest/70 hover:border-forest/30"
                }`}
              >
                {region}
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
              className="block list-none p-0 sm:grid sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {visibleDestinations.map((destination) => (
                <li
                  key={destination._id}
                  data-stack-item
                  className="sticky top-24 mb-6 sm:static sm:mb-0 sm:h-full motion-reduce:static"
                >
                  <div
                    data-stack-inner
                    className="h-full origin-top transition-transform duration-200 ease-out motion-reduce:transition-none"
                  >
                    <DestinationCard destination={destination} />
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
            <div className="mt-10 flex justify-end sm:mt-12">
              <button
                type="button"
                aria-controls="destination-grid"
                aria-expanded={showAll}
                onClick={() => setShowAll((expanded) => !expanded)}
                className="inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-[#e8951a] px-5 font-sans text-xs font-medium text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                {showAll ? "Show Less Destinations" : "Find More Destinations"}
                <span aria-hidden="true">{showAll ? "↑" : "↓"}</span>
              </button>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
