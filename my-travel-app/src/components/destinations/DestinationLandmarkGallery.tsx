"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { m, useReducedMotion } from "motion/react";
import {
  EASE,
  Reveal,
  Reveal3D,
  RevealBlur,
} from "@/components/motion/primitives";
import styles from "./DestinationLandmarkGallery.module.css";

export type DestinationLandmark = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  lqip?: string | null;
  alt: string;
};

function LandmarkThumbnailButton({
  landmark,
  index,
  onSelect,
  className,
  sizes,
}: {
  landmark: DestinationLandmark;
  index: number;
  onSelect: (index: number) => void;
  className: string;
  sizes: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`View ${landmark.title}`}
      className={`group relative min-w-0 overflow-hidden rounded-lg bg-[#efeade] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber ${className}`}
    >
      {landmark.imageUrl ? (
        <Image
          src={landmark.imageUrl}
          alt=""
          fill
          sizes={sizes}
          placeholder={landmark.lqip ? "blur" : "empty"}
          blurDataURL={landmark.lqip ?? undefined}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : null}
    </button>
  );
}

export function DestinationLandmarkGallery({
  landmarks,
}: {
  landmarks: DestinationLandmark[];
}) {
  const visibleLandmarks = landmarks.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const [outgoingLandmark, setOutgoingLandmark] =
    useState<DestinationLandmark | null>(null);
  const landmarkTabsRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<{
    x: number;
    y: number;
    pointerId: number;
    active: boolean;
  } | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const activeLandmark = visibleLandmarks[activeIndex];
  const reduceMotion = useReducedMotion();
  const sideLandmarks = visibleLandmarks
    .map((landmark, index) => ({ landmark, index }))
    .filter(({ index }) => index !== activeIndex);

  useEffect(() => {
    if (!outgoingLandmark) return;

    const timeoutId = window.setTimeout(() => {
      setOutgoingLandmark(null);
    }, 450);

    return () => window.clearTimeout(timeoutId);
  }, [outgoingLandmark]);

  if (!activeLandmark) return null;
  const firstSideLandmark = sideLandmarks[0];
  const lowerLandmarks = sideLandmarks.slice(1, 3);
  const additionalLandmarks = sideLandmarks.slice(1);

  function selectLandmark(index: number) {
    if (index === activeIndex) return;

    setOutgoingLandmark(activeLandmark);
    setActiveIndex(index);

    const tabList = landmarkTabsRef.current;
    const selectedTab = tabList?.querySelector<HTMLButtonElement>(
      `[data-landmark-tab="${index}"]`,
    );

    if (
      tabList &&
      selectedTab &&
      window.matchMedia("(min-width: 768px)").matches
    ) {
      const tabListRect = tabList.getBoundingClientRect();
      const selectedTabRect = selectedTab.getBoundingClientRect();
      const left =
        tabList.scrollLeft +
        selectedTabRect.left -
        tabListRect.left -
        (tabListRect.width - selectedTabRect.width) / 2;

      tabList.scrollTo({
        left,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (visibleLandmarks.length < 2) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    swipeRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
      active: false,
    };
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const swipe = swipeRef.current;
    if (!swipe || swipe.pointerId !== event.pointerId) return;

    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;

    if (!swipe.active) {
      // Only take over once the gesture is clearly horizontal so vertical
      // page scrolling keeps working on touch screens.
      if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(dy)) return;
      swipe.active = true;
      setDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is best-effort (e.g. synthetic events).
      }
    }

    setDragOffset(Math.max(-56, Math.min(56, dx * 0.35)));
  }

  function handlePointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    const swipe = swipeRef.current;
    if (!swipe || swipe.pointerId !== event.pointerId) return;

    swipeRef.current = null;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    setDragging(false);
    setDragOffset(0);

    if (!swipe.active) return;
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;

    const step = dx < 0 ? 1 : -1;
    selectLandmark(
      (activeIndex + step + visibleLandmarks.length) % visibleLandmarks.length,
    );
  }

  function handlePointerCancel() {
    swipeRef.current = null;
    setDragging(false);
    setDragOffset(0);
  }

  return (
    <section aria-labelledby="landmarks-heading" className="mt-8 sm:mt-10">
      <RevealBlur>
        <h2
          id="landmarks-heading"
          className="font-serif text-3xl leading-tight font-normal sm:text-[42px]"
          style={{ fontVariationSettings: '"opsz" 42' }}
        >
            Postcards from the Road
        </h2>
      </RevealBlur>

      <Reveal>
      {visibleLandmarks.length > 1 ? (
        <div className="mt-5 flex items-center justify-between gap-3 md:hidden">
          <button
            type="button"
            onClick={() =>
              selectLandmark(
                (activeIndex - 1 + visibleLandmarks.length) %
                  visibleLandmarks.length,
              )
            }
            aria-label="Previous landmark"
            className={`${styles.control} grid size-10 shrink-0 place-items-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber`}
          >
            <svg
              aria-hidden="true"
              className={`size-5 ${styles.nudgeLeft}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15 18-6-6 6-6"
              />
            </svg>
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate font-serif text-lg text-forest">
              {activeLandmark.title}
            </p>
            <p className="font-sans text-xs text-forest/65">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(visibleLandmarks.length).padStart(2, "0")} landmarks
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              selectLandmark((activeIndex + 1) % visibleLandmarks.length)
            }
            aria-label="Next landmark"
            className={`${styles.control} grid size-10 shrink-0 place-items-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber`}
          >
            <svg
              aria-hidden="true"
              className={`size-5 ${styles.nudgeRight}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m9 18 6-6-6-6"
              />
            </svg>
          </button>
        </div>
      ) : null}

      <div
        ref={landmarkTabsRef}
        aria-label="Choose a landmark"
        style={{
          gridTemplateColumns: `repeat(${visibleLandmarks.length}, minmax(0, 1fr))`,
        }}
        className="mt-6 hidden gap-0 overflow-x-auto border-b border-forest/15 md:grid"
      >
        {visibleLandmarks.map((landmark, index) => (
          <button
            key={landmark.id}
            data-landmark-tab={index}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => selectLandmark(index)}
            className={`w-full min-w-[155px] shrink-0 px-3 py-3 text-left font-sans text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-amber sm:text-sm md:min-w-0 ${
              activeIndex === index
                ? "font-medium text-forest"
                : "text-forest/65 hover:text-forest"
            }`}
          >
            <span className="relative inline-block">
              {String(index + 1).padStart(2, "0")}. {landmark.title}
              {activeIndex === index ? (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 left-0 h-0.5 w-full bg-amber"
                />
              ) : null}
            </span>
          </button>
        ))}
      </div>
      </Reveal>

      <Reveal3D
        className={`mt-4 grid gap-3 ${
          firstSideLandmark
            ? sideLandmarks.length === 4
              ? "md:aspect-[2.4] md:grid-cols-2"
              : "md:aspect-[2.4] md:grid-cols-[minmax(0,2.14fr)_minmax(0,1fr)]"
            : ""
        }`}
      >
        <div
          className={`relative aspect-[1.6] min-h-0 touch-pan-y overflow-hidden rounded-lg bg-[#efeade] select-none md:aspect-auto ${
            visibleLandmarks.length > 1
              ? dragging
                ? "cursor-grabbing"
                : "md:cursor-grab"
              : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerCancel}
        >
          <div
            className="absolute inset-0"
            style={{
              transform: `translate3d(${dragOffset}px, 0, 0) scale(${
                1 - Math.abs(dragOffset) / 2400
              })`,
              filter:
                dragOffset === 0
                  ? undefined
                  : `blur(${(Math.abs(dragOffset) / 48).toFixed(2)}px)`,
              transition: dragging
                ? "none"
                : "transform 280ms cubic-bezier(0.2, 0.75, 0.25, 1), filter 280ms cubic-bezier(0.2, 0.75, 0.25, 1)",
              willChange: "transform, filter",
            }}
          >
            {outgoingLandmark?.imageUrl ? (
              <Image
                key={outgoingLandmark.id}
                src={outgoingLandmark.imageUrl}
                alt=""
                fill
                draggable={false}
                sizes="(max-width: 768px) 100vw, 780px"
                className={styles.imageExit}
              />
            ) : null}
            {activeLandmark.imageUrl ? (
              <Image
                key={activeLandmark.id}
                src={activeLandmark.imageUrl}
                alt={activeLandmark.alt}
                fill
                draggable={false}
                sizes="(max-width: 768px) 100vw, 780px"
                placeholder={activeLandmark.lqip ? "blur" : "empty"}
                blurDataURL={activeLandmark.lqip ?? undefined}
                className={styles.imageEnter}
              />
            ) : null}
          </div>
        </div>
        {firstSideLandmark ? (
          <div
            className={`hidden gap-3 md:grid md:min-h-0 ${
              sideLandmarks.length === 4
                ? "md:grid-cols-2 md:grid-rows-2"
                : sideLandmarks.length > 4
                  ? "md:grid-cols-2 md:grid-rows-3"
                  : "md:grid-rows-2"
            }`}
          >
            {sideLandmarks.length === 4 ? (
              sideLandmarks.map(({ landmark, index }) => (
                <LandmarkThumbnailButton
                  key={landmark.id}
                  landmark={landmark}
                  index={index}
                  onSelect={selectLandmark}
                  className="aspect-[4/3] md:aspect-auto"
                  sizes="(max-width: 1023px) 25vw, 300px"
                />
              ))
            ) : (
              <>
                <LandmarkThumbnailButton
                  landmark={firstSideLandmark.landmark}
                  index={firstSideLandmark.index}
                  onSelect={selectLandmark}
                  className={`aspect-[1.6] md:aspect-auto ${
                    sideLandmarks.length > 4 ? "md:col-span-2" : ""
                  }`}
                  sizes="(max-width: 1023px) 33vw, 400px"
                />
                {lowerLandmarks.length ? (
                  <div
                    className={`grid min-h-0 grid-cols-2 gap-3 ${
                      sideLandmarks.length > 4
                        ? "md:col-span-2 md:row-span-2 md:grid-rows-2"
                        : ""
                    }`}
                  >
                    {(sideLandmarks.length > 4
                      ? additionalLandmarks
                      : lowerLandmarks
                    ).map(({ landmark, index }) => (
                      <LandmarkThumbnailButton
                        key={landmark.id}
                        landmark={landmark}
                        index={index}
                        onSelect={selectLandmark}
                        className="aspect-[0.75] md:aspect-auto"
                        sizes="(max-width: 1023px) 16vw, 200px"
                      />
                    ))}
                  </div>
                ) : null}
              </>
            )}
          </div>
        ) : null}
      </Reveal3D>

      <m.div
        key={activeLandmark.id}
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <h3
          className={`mt-4 font-serif text-2xl font-normal sm:text-3xl ${
            visibleLandmarks.length > 1 ? "hidden md:block" : ""
          }`}
        >
          {activeLandmark.title}
        </h3>
        <p className="mt-3 w-full font-sans text-base leading-7 text-forest/75 sm:text-lg sm:leading-[1.6]">
          {activeLandmark.description}
        </p>
      </m.div>
    </section>
  );
}
