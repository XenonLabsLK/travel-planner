"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { CustomerReviewItem } from "@/sanity/queries/reviews";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { EASE, Parallax, Reveal } from "@/components/motion/primitives";

interface SharedMemoriesSectionProps {
  reviews: CustomerReviewItem[];
  illustrationSrc?: string;
  autoPlayMs?: number;
  className?: string;
}

function PlatformIcon({ source }: { source: string }) {
  const isTripadvisor = source?.trim().toLowerCase() === "tripadvisor";

  if (isTripadvisor) {
    return (
      <span
        className="inline-flex items-center gap-1.5"
        aria-label="Tripadvisor"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="15" fill="#34E0A1" />
          <path
            d="M7.5 11.8C10 10.4 12.9 9.8 16 9.8s6 .6 8.5 2"
            stroke="#002B11"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx="11.3"
            cy="16.5"
            r="4.2"
            fill="#FFFFFF"
            stroke="#002B11"
            strokeWidth="1.7"
          />
          <circle
            cx="20.7"
            cy="16.5"
            r="4.2"
            fill="#FFFFFF"
            stroke="#002B11"
            strokeWidth="1.7"
          />
          <circle cx="11.3" cy="16.5" r="1.7" fill="#002B11" />
          <circle cx="20.7" cy="16.5" r="1.7" fill="#002B11" />
          <path d="M16 18.8L13.9 22.3h4.2L16 18.8z" fill="#002B11" />
        </svg>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5" aria-label="Google">
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] shrink-0"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
        />
      </svg>
    </span>
  );
}

function formatMonthYear(dateStr?: string | null) {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function SharedMemoriesSection({
  reviews,
  illustrationSrc = "/images/SigiriyaMaiden.svg",
  autoPlayMs = 6000,
  className = "",
}: SharedMemoriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [canDrag, setCanDrag] = useState(false);
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.5"],
  });

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => setCanDrag(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const count = reviews.length;

  useEffect(() => {
    if (count <= 1 || isPaused || isDragging || !autoPlayMs || reduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [count, isPaused, isDragging, autoPlayMs, reduceMotion]);

  if (count === 0) return null;

  const active = reviews[activeIndex];
  const currentNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(count).padStart(2, "0");

  const formattedExperience = formatMonthYear(active.experienceDate);
  const formattedReviewDate = formatMonthYear(active.reviewDate);
  const dateLabel = formattedExperience
    ? `Visited ${formattedExperience}`
    : formattedReviewDate;

  return (
    <section
      id="reviews"
      ref={sectionRef}
      aria-labelledby="shared-memories-heading"
      className={`cv-auto relative w-full overflow-hidden bg-background pb-20 sm:pb-28 ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!isDragging) setIsPaused(false);
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1140px] px-6">
        {/* Top Full-Width Section Divider */}
        <div className="border-t border-border/80" />

        {/* Header + Top-Right Illustration Row */}
        <div className="relative flex items-start justify-between gap-8 pt-14 sm:pt-20">
          <div className="max-w-[720px] pt-2 sm:pt-4">
            {illustrationSrc && (
              <div className="mb-6 flex justify-center md:hidden">
                <Image
                  src={illustrationSrc}
                  alt=""
                  width={120}
                  height={138}
                  className="h-auto w-[120px] object-contain"
                />
              </div>
            )}

            <Reveal>
              <h2
                id="shared-memories-heading"
                className="font-serif text-[38px] font-normal leading-[1.15] tracking-tight text-forest sm:text-[50px]"
              >
                A glimpse of shared memories
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 font-sans text-[17px] leading-[1.6] text-text/75 sm:text-[18.5px]">
                Notes from travelers who explored Sri Lanka with Praneeth at an
                unhurried pace.
              </p>
            </Reveal>
          </div>

          {illustrationSrc && (
            <Parallax
              distance={24}
              className="pointer-events-none hidden shrink-0 md:block md:w-[205px] lg:w-[235px]"
            >
              <Image
                src={illustrationSrc}
                alt=""
                width={235}
                height={270}
                className="h-auto w-full object-contain"
              />
            </Parallax>
          )}
        </div>

        {/* Content Column */}
        <div className="mt-10 w-full sm:mt-12">
          {/* Divider Above Active Review */}
          <div className="border-t border-border/80" />

          {/* Active Review Stage */}
          <div className="pt-8 sm:pt-10">
            {/* Top Meta Row: Orange Tag | Index Counter */}
            <div className="flex min-h-[20px] items-center justify-between gap-4">
              <span className="font-sans text-[13px] font-normal text-[#E8832A] sm:text-[14px]">
                {active.tourTag || `${active.source} Review`}
              </span>

              <span className="font-sans text-[13px] tabular-nums text-text/50 sm:text-[14px]">
                {currentNum}/{totalNum}
              </span>
            </div>

            {/* Main Quote — fixed slot so the section never jumps between reviews */}
            <div className="mt-6 h-[168px] overflow-hidden sm:h-[204px] lg:h-[228px]">
              <AnimatePresence mode="wait" initial={false}>
                <m.blockquote
                  key={activeIndex}
                  className={canDrag ? "line-clamp-6 cursor-grab touch-pan-y font-serif text-[19px] leading-[1.45] font-normal text-forest select-none active:cursor-grabbing sm:text-[24px] sm:leading-[1.4] lg:text-[27px] lg:leading-[1.38]" : "line-clamp-6 font-serif text-[19px] leading-[1.45] font-normal text-forest sm:text-[24px] sm:leading-[1.4] lg:text-[27px] lg:leading-[1.38]"}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  whileDrag={reduceMotion || !canDrag ? undefined : { scale: 0.99 }}
                  drag={reduceMotion || !canDrag ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.12}
                  dragMomentum={false}
                  onDragStart={() => {
                    setIsDragging(true);
                    setIsPaused(true);
                  }}
                  onDragEnd={(_, info) => {
                    setIsDragging(false);
                    setIsPaused(false);
                    if (info.offset.x < -60) {
                      setActiveIndex((activeIndex + 1) % count);
                    } else if (info.offset.x > 60) {
                      setActiveIndex((activeIndex - 1 + count) % count);
                    }
                  }}
                >
                  “{active.quote}”
                </m.blockquote>
              </AnimatePresence>
            </div>

            {/* Read More Link (links to original Google / Tripadvisor review) */}
            <div className="mt-3 min-h-[22px]">
              {active.sourceUrl && (
                <a
                  href={active.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read full review by ${active.reviewerName} on ${active.source}`}
                  className="inline-flex items-center gap-1 font-sans text-[12.5px] font-medium text-[#E8832A] underline-offset-4 transition-colors hover:text-forest hover:underline sm:text-[13.5px]"
                >
                  <span>Read more</span>
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </div>

            {/* Platform Icon + Date */}
            <div className="mt-5 flex min-h-[22px] items-center gap-2.5 text-[12px] text-text/65 sm:mt-6 sm:text-[13px]">
              <PlatformIcon source={active.source} />
              {dateLabel && (
                <>
                  <span aria-hidden="true" className="text-text/40">
                    •
                  </span>
                  <span>{dateLabel}</span>
                </>
              )}
            </div>

            {/* Bottom Divider */}
            <div className="mt-6 border-t border-border/80" />

            {/* Footer Row: Reviewer Name & Subtitle | Pagination Dots */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="min-h-[40px]">
                <p className="font-sans text-[14px] font-normal text-forest sm:text-[15px]">
                  — {active.reviewerName}
                </p>
                {active.tripSubtitle && (
                  <p className="mt-1 font-sans text-[12px] text-text/55 sm:text-[13px]">
                    {active.tripSubtitle}
                  </p>
                )}
              </div>

              {count > 1 && (
                <div
                  className="flex max-w-full flex-wrap items-center justify-end"
                  role="tablist"
                  aria-label="Select review"
                >
                  {reviews.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item._key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show review ${idx + 1} from ${item.reviewerName}`}
                        onClick={() => setActiveIndex(idx)}
                        className="group flex h-11 w-8 cursor-pointer items-center justify-center"
                      >
                        <span
                          className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${
                            isActive
                              ? "w-7 bg-[#E8832A]"
                              : "w-2 bg-text/25 group-hover:bg-text/45"
                          }`}
                        >
                          {isActive && (
                            <m.span
                              layoutId="active-review-dot"
                              className="absolute inset-0 rounded-full bg-[#E8832A]"
                              transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 30,
                              }}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Scroll-linked progress */}
            <div className="mt-10 h-px w-full bg-border/60" aria-hidden="true">
              <m.div
                className="h-px origin-left bg-[#E8832A]"
                style={{ scaleX: reduceMotion ? 1 : scrollYProgress }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { SharedMemoriesSection as TestimonialsSection };