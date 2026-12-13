"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { Container } from "@/components/ui/Container";
import { useMobileCardStack } from "@/components/tours/useMobileCardStack";
import { client } from "@/sanity/client";
import type { DestinationCardItem } from "@/sanity/queries/destinations";

const imageBuilder = createImageUrlBuilder(client);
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

function getDestinationImageUrl(destination: DestinationCardItem) {
  const image = destination.image;
  if (!image?.asset?._ref) return null;

  return imageBuilder
    .image(image)
    .width(900)
    .height(600)
    .fit("crop")
    .quality(85)
    .auto("format")
    .url();
}

function DestinationCard({
  destination,
}: {
  destination: DestinationCardItem;
}) {
  const imageUrl = getDestinationImageUrl(destination);

  return (
    <article
      id={`destination-${destination.slug}`}
      aria-labelledby={`destination-${destination.slug}-heading`}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#E6E3DC] bg-white shadow-[0_1px_2px_rgba(35,49,40,0.06)] scroll-mt-28"
    >
      <div className="relative aspect-[1.62] shrink-0 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={destination.image?.alt || destination.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div
            role="img"
            aria-label={`No image available for ${destination.title}`}
            className="flex h-full items-center justify-center bg-border/40 font-sans text-sm text-forest/60"
          >
            Image coming soon
          </div>
        )}
        <span className="absolute bottom-4 left-4 rounded-full bg-forest/90 px-4 py-2 font-sans text-xs font-medium text-background shadow-sm transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100">
          {destination.places || destination.primaryRegion || destination.region}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          id={`destination-${destination.slug}-heading`}
          className="font-serif text-[23px] leading-[1.22] font-semibold text-forest"
        >
          {destination.title}
        </h3>
        <p className="mt-3 line-clamp-3 min-h-[72px] max-w-xl font-sans text-sm leading-6 text-forest/70">
          {destination.summary}
        </p>
        <Link
          href={`/destinations/${destination.slug}`}
          className="mt-auto inline-flex items-center gap-2 border-t border-[#EAE7E1] pt-4 font-sans text-sm font-medium text-forest hover:text-forest/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          Explore the place <span aria-hidden="true">↗</span>
        </Link>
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
  const [showFiltersHint, setShowFiltersHint] = useState(false);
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
      setShowFiltersHint(remaining > 8);
    };

    updateHint();
    rail.addEventListener("scroll", updateHint, { passive: true });
    window.addEventListener("resize", updateHint);

    return () => {
      rail.removeEventListener("scroll", updateHint);
      window.removeEventListener("resize", updateHint);
    };
  }, []);

  return (
    <>
      <nav aria-label="Browse destinations by landscape">
        <Container className="flex flex-col gap-3 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:py-7 lg:gap-0 lg:!px-0">
          <span className="font-sans text-[11px] font-medium tracking-[0.08em] text-forest/60 sm:text-xs lg:w-[285px] lg:shrink-0">
            FOLLOW YOUR CURIOSITY
          </span>
          <div className="relative -mx-4 sm:static sm:mx-0 sm:min-w-0 sm:flex-1">
            <div
              ref={railRef}
              role="group"
              aria-label="Filter destinations"
              className="flex gap-2 overflow-x-auto overscroll-x-contain px-4 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-between sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:flex-nowrap lg:gap-4"
            >
            <button
              type="button"
              aria-pressed={selectedRegion === null}
              onClick={() => selectRegion(null)}
              className={`inline-flex min-h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3.5 font-sans text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:flex-1 lg:px-5 ${
                selectedRegion === null
                  ? "border-forest bg-forest text-background hover:bg-forest/90"
                  : "border-[#d9d8ca] text-forest hover:border-forest hover:bg-white/50"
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
                className={`inline-flex min-h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-3.5 font-sans text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:flex-1 lg:px-5 ${
                  selectedRegion === region
                    ? "border-forest bg-forest text-background hover:bg-forest/90"
                    : "border-[#d9d8ca] text-forest hover:border-forest hover:bg-white/50"
                }`}
              >
                {region}
              </button>
            ))}
            </div>
            {showFiltersHint ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-1 flex items-center bg-gradient-to-l from-background via-background/90 to-transparent pl-10 pr-2 sm:hidden"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-forest shadow-sm ring-1 ring-[#E6E3DC] motion-safe:animate-[filter-hint-nudge_1.6s_ease-in-out_infinite]">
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
        className="scroll-mt-24 pt-6 pb-10 sm:scroll-mt-28 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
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
