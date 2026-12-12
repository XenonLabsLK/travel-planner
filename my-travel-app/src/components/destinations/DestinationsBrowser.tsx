"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { Container } from "@/components/ui/Container";
import { client } from "@/sanity/client";
import type { DestinationCardItem } from "@/sanity/queries/destinations";

const imageBuilder = createImageUrlBuilder(client);
const INITIAL_DESTINATION_COUNT = 4;

function getDestinationImageUrl(destination: DestinationCardItem) {
  const image = destination.image;
  if (!image?.asset?._ref) return null;

  return imageBuilder
    .image(image)
    .width(900)
    .height(600)
    .fit("crop")
    .quality(85)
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
      className="scroll-mt-28"
    >
      <div className="relative h-[260px] overflow-hidden rounded-2xl sm:h-[300px] lg:h-[330px]">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={destination.image?.alt || destination.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 624px"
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
        <span className="absolute bottom-4 left-4 rounded-full bg-background/95 px-4 py-2 font-sans text-xs font-medium text-forest shadow-sm">
          {destination.places || destination.region}
        </span>
      </div>
      <h3
        id={`destination-${destination.slug}-heading`}
        className="mt-6 font-serif text-2xl font-normal sm:text-[30px]"
      >
        {destination.title}
      </h3>
      <p className="mt-2 max-w-xl font-sans text-base leading-6 text-forest/70">
        {destination.summary}
      </p>
      <Link
        href={`/destinations/${destination.slug}`}
        className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-medium text-forest hover:text-forest/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      >
        Explore the place <span aria-hidden="true">↗</span>
      </Link>
      <div className="mt-5 h-px bg-[#d9d8ca]" aria-hidden="true" />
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
  const regions = Array.from(
    new Set(destinations.map((destination) => destination.region.trim())),
  ).filter(Boolean);
  const matchingDestinations =
    selectedRegion === null
      ? destinations
      : destinations.filter(
          (destination) => destination.region.trim() === selectedRegion,
        );
  const visibleDestinations = showAll
    ? matchingDestinations
    : matchingDestinations.slice(0, INITIAL_DESTINATION_COUNT);
  const hasMoreDestinations =
    matchingDestinations.length > INITIAL_DESTINATION_COUNT;

  function selectRegion(region: string | null) {
    setSelectedRegion(region);
    setShowAll(false);
  }

  return (
    <>
      <nav aria-label="Browse destinations by landscape">
        <Container className="flex flex-col gap-4 border-y border-[#d9d8ca] py-7 sm:flex-row sm:flex-wrap sm:items-center lg:gap-0 lg:!px-0">
          <span className="font-sans text-xs font-medium tracking-[0.08em] text-forest/60 lg:w-[285px] lg:shrink-0">
            FOLLOW YOUR CURIOSITY
          </span>
          <div className="flex flex-wrap gap-3 sm:min-w-0 sm:flex-1 sm:justify-between lg:flex-nowrap lg:gap-4">
            <button
              type="button"
              aria-pressed={selectedRegion === null}
              onClick={() => selectRegion(null)}
              className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 font-sans text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:flex-1 ${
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
                className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 font-sans text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:flex-1 ${
                  selectedRegion === region
                    ? "border-forest bg-forest text-background hover:bg-forest/90"
                    : "border-[#d9d8ca] text-forest hover:border-forest hover:bg-white/50"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </Container>
      </nav>

      <section
        id="destinations"
        aria-label="Destinations"
        className="scroll-mt-28 py-16 sm:py-20 lg:py-24"
      >
        <Container>
          {visibleDestinations.length > 0 ? (
            <div
              id="destination-grid"
              className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-14"
            >
              {visibleDestinations.map((destination) => (
                <DestinationCard
                  key={destination._id}
                  destination={destination}
                />
              ))}
            </div>
          ) : (
            <p className="font-sans text-base text-forest/70">
              No destinations are published yet. Add and publish destinations
              in Sanity to show them here.
            </p>
          )}

          {hasMoreDestinations ? (
            <div className="mt-12 flex justify-end">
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
