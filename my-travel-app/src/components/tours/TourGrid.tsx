"use client";

import { useEffect, useRef, useState } from "react";
import { TourCard } from "@/components/tours/TourCard";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { useMobileCardStack } from "@/components/tours/useMobileCardStack";
import {
  TOUR_INTEREST_CATEGORIES,
  toursPageCopy,
} from "@/data/toursPage";
import type { TourCardData } from "@/sanity/queries/tours";

type TourGridProps = {
  tours: TourCardData[];
};

const praneethStandards = [
  {
    icon: "guarantee",
    title: "100% Guaranteed Departures",
    description:
      "Once you confirm your spot, the departure is locked. No unexpected cancellations or minimum group hurdles.",
  },
  {
    icon: "guide",
    title: "Native Expedition Leaders",
    description:
      "Led by certified local naturalists, historians, and geologists who open gates into genuine community life.",
  },
  {
    icon: "carbon",
    title: "Carbon-Neutral Journeys",
    description:
      "Every nautical mile, rail transit, and lodge stay is 100% offset via verified habitat rewilding trusts.",
  },
  {
    icon: "rebooking",
    title: "Flexible Rebooking",
    description:
      "Change your expedition departure date up to 45 days before departure with zero administrative friction.",
  },
] as const;

function StandardIcon({
  name,
}: {
  name: (typeof praneethStandards)[number]["icon"];
}) {
  const iconPaths = {
    guarantee: (
      <>
        <path d="m12 3 2.2 1.4 2.6-.1.9 2.4 2.1 1.5-.7 2.5.7 2.5-2.1 1.5-.9 2.4-2.6-.1L12 21l-2.2-1.4-2.6.1-.9-2.4-2.1-1.5.7-2.5-.7-2.5 2.1-1.5.9-2.4 2.6.1L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    guide: (
      <>
        <rect x="5" y="6" width="14" height="15" rx="1.5" />
        <path d="M9 6V3h6v3M9 11h6M9 15h2M15 15h.01" />
      </>
    ),
    carbon: (
      <>
        <path d="M20 4C11 4 5 6 5 13a6 6 0 0 0 6 6c7 0 9-7 9-15Z" />
        <path d="M4 20c2-5 5-8 10-11" />
      </>
    ),
    rebooking: (
      <>
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M6 9a7 7 0 0 1 12-2l2 5M4 12l2 5a7 7 0 0 0 12-2" />
        <path d="m10 10 2 2-2 2M14 10l-2 2 2 2" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 text-forest"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

function TourCardPlaceholder() {
  return (
    <li aria-hidden="true" className="mb-6 sm:mb-0 sm:h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-white shadow-[0_1px_2px_rgba(35,49,40,0.06)]">
        <SanityImageFrame
          width={900}
          height={556}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="aspect-[1.62] shrink-0"
        />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="h-7 w-4/5 rounded bg-[#F0EDE6]" />
          <div className="mt-1 h-7 w-3/5 rounded bg-[#F0EDE6]" />
          <div className="mt-4 h-4 rounded bg-[#F0EDE6]" />
          <div className="mt-2 h-4 w-3/4 rounded bg-[#F0EDE6]" />
          <div className="mt-2 h-4 w-2/3 rounded bg-[#F0EDE6]" />
          <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#EAE7E1] pt-5">
            <div className="min-h-[2.875rem] space-y-2">
              <div className="h-3.5 w-28 rounded bg-[#F0EDE6]" />
              <div className="h-3.5 w-32 rounded bg-[#F0EDE6]" />
            </div>
            <div className="h-11 w-32 rounded-full bg-[#F0EDE6]" />
          </div>
        </div>
      </div>
    </li>
  );
}

export function TourGrid({ tours }: TourGridProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const tourCategories = (tour: TourCardData) =>
    Array.from(
      new Set(
        [tour.interestCategory, ...(tour.interestCategories ?? [])].filter(
          (category): category is string => Boolean(category),
        ),
      ),
    );
  const filters = [
    { label: "All Tours", value: "all" },
    ...Array.from(
      new Set([
        ...TOUR_INTEREST_CATEGORIES,
        ...tours.flatMap((tour) => tourCategories(tour)),
      ]),
    )
      .sort((first, second) => first.localeCompare(second))
      .map((category) => ({ label: category, value: category })),
  ];
  const filteredTours =
    activeFilter === "all"
      ? tours
      : tours.filter((tour) => tourCategories(tour).includes(activeFilter));
  const visibleTours = filteredTours.slice(0, visibleCount);
  const listRef = useMobileCardStack(`${activeFilter}:${visibleTours.length}`);

  const railRef = useRef<HTMLDivElement>(null);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(false);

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
  }, [filters.length]);

  return (
    <section
      id="featured-tours"
      className="mx-auto w-full max-w-[1240px] scroll-mt-24 px-5 sm:px-8 lg:px-0"
    >
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="shrink-0">
            <p className="font-[family-name:var(--font-dm-sans)] text-sm font-semibold tracking-[0.12em] text-amber">
              {toursPageCopy.sectionEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-tight font-semibold text-forest sm:text-5xl">
              {toursPageCopy.sectionTitle}
            </h2>
            <p className="mt-2 font-[family-name:var(--font-dm-sans)] text-base leading-7 text-forest/70">
              {toursPageCopy.sectionDescription}
            </p>
          </div>

          <div className="relative -mx-5 min-w-0 sm:mx-0 lg:max-w-[52%]">
            <div
              ref={railRef}
              className="flex flex-nowrap gap-2 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:gap-2.5 sm:px-0 sm:pb-0"
              role="group"
              aria-label="Filter tours"
            >
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={activeFilter === filter.value}
                  onClick={() => {
                    setActiveFilter(filter.value);
                    setVisibleCount(6);
                  }}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-full border px-3.5 font-[family-name:var(--font-dm-sans)] text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:px-5 ${
                    activeFilter === filter.value
                      ? "border-forest bg-forest text-background"
                      : "border-[#E6E3DC] bg-white text-forest/70 hover:border-forest/30"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            {showLeftFade ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-1 w-14 bg-gradient-to-r from-background via-background/85 to-transparent sm:bottom-0"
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
        </div>

        <ul
          ref={listRef}
          className="block sm:grid sm:gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {visibleTours.map((tour) => (
            <li
              key={tour._id}
              data-stack-item
              className="sticky top-24 mb-6 sm:static sm:mb-0 sm:h-full motion-reduce:static"
            >
              <div
                data-stack-inner
                className="h-full origin-top transition-transform duration-200 ease-out motion-reduce:transition-none"
              >
                <TourCard tour={tour} />
              </div>
            </li>
          ))}
          {tours.length === 0
            ? Array.from({ length: 6 }, (_, index) => (
                <TourCardPlaceholder key={index} />
              ))
            : null}
        </ul>

        <div className="mt-[58px] py-5">
          <div className="mx-auto max-w-[920px] px-1 text-center">
            <p className="font-[family-name:var(--font-dm-sans)] text-xs text-forest/60">
              {toursPageCopy.countPrefix} {visibleTours.length}{" "}
              {toursPageCopy.countSeparator} {filteredTours.length}{" "}
              {toursPageCopy.countSuffix}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + 6)}
                disabled={visibleTours.length >= filteredTours.length}
                className="min-h-10 rounded-full border border-[#D8D1C3] bg-white px-6 font-[family-name:var(--font-dm-sans)] text-xs font-semibold text-forest transition-colors hover:bg-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
              >
                {toursPageCopy.loadMore}
              </button>
              <a
                href="#inquiry"
                className="inline-flex min-h-10 items-center gap-2 rounded-full px-5 font-[family-name:var(--font-dm-sans)] text-xs font-semibold text-forest hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                >
                  <path d="M4 7h9M17 7h3M4 17h3M11 17h9M13 4v6M7 14v6" />
                </svg>
                {toursPageCopy.requestItinerary}
              </a>
            </div>
          </div>
        </div>
      <section
        className="mt-[var(--section-gap)] rounded-[28px] border border-[#E8E6E0] bg-white px-6 py-12 sm:px-10 sm:py-14"
        aria-labelledby="praneeth-standard-heading"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-[family-name:var(--font-dm-sans)] text-xs font-semibold tracking-[0.12em] text-amber">
            THE &quot;PRANEETHTOURS&quot; STANDARD
          </p>
          <h2
            id="praneeth-standard-heading"
            className="mt-3 font-serif text-3xl leading-tight font-semibold text-forest sm:text-4xl"
          >
            Conscious Luxury, Frictionless Exploration
          </h2>
        </div>
        <ul className="section-content-gap grid gap-8 rounded-[20px] bg-[#FCFBF9] px-5 py-7 sm:grid-cols-2 sm:gap-x-11 sm:px-7 sm:py-8 xl:grid-cols-4">
          {praneethStandards.map((standard) => (
            <li key={standard.title}>
              <StandardIcon name={standard.icon} />
              <h3 className="mt-6 font-[family-name:var(--font-dm-sans)] text-base leading-6 font-semibold text-[#263246]">
                {standard.title}
              </h3>
              <p className="mt-2 font-[family-name:var(--font-dm-sans)] text-[13px] leading-[1.55] text-[#3F4A5C]">
                {standard.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
