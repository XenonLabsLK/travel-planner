"use client";

import Image from "next/image";
import { useState } from "react";

export type DestinationLandmark = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  alt: string;
};

export function DestinationLandmarkGallery({
  landmarks,
}: {
  landmarks: DestinationLandmark[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLandmark = landmarks[activeIndex];
  const sideLandmarks = landmarks
    .map((landmark, index) => ({ landmark, index }))
    .filter(({ index }) => index !== activeIndex);

  if (!activeLandmark) return null;
  const firstSideLandmark = sideLandmarks[0];
  const lowerLandmarks = sideLandmarks.slice(1, 3);

  return (
    <section aria-labelledby="landmarks-heading" className="mt-20 border-t border-forest/15 pt-16 sm:mt-28 sm:pt-20">
      <h2
        id="landmarks-heading"
        className="font-serif text-3xl leading-tight font-normal sm:text-[42px]"
        style={{ fontVariationSettings: '"opsz" 42' }}
      >
          Four landmarks on the rock
      </h2>

      <div
        aria-label="Choose a landmark"
        className="mt-6 flex gap-0 overflow-x-auto border-b border-forest/15 md:grid md:grid-cols-4"
      >
        {landmarks.map((landmark, index) => (
          <button
            key={landmark.id}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className={`w-full min-w-[155px] shrink-0 border-b-2 px-3 py-3 text-left font-sans text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-amber sm:text-sm md:min-w-0 ${
              activeIndex === index
                ? "border-amber font-medium text-forest"
                : "border-transparent text-forest/65 hover:text-forest"
            }`}
          >
            {String(index + 1).padStart(2, "0")}. {landmark.title}
          </button>
        ))}
      </div>

      <div
        className={`mt-4 grid gap-3 ${
          firstSideLandmark
            ? "md:aspect-[2.4] md:grid-cols-[minmax(0,2.14fr)_minmax(0,1fr)]"
            : ""
        }`}
      >
        <div className="relative aspect-[1.6] min-h-0 overflow-hidden rounded-lg bg-[#efeade] md:aspect-auto">
          {activeLandmark.imageUrl ? (
            <Image
              src={activeLandmark.imageUrl}
              alt={activeLandmark.alt}
              fill
              sizes="(max-width: 768px) 100vw, 780px"
              className="object-cover"
            />
          ) : null}
        </div>
        {firstSideLandmark ? (
          <div className="grid grid-rows-2 gap-3 md:min-h-0">
            {[firstSideLandmark].map(({ landmark, index }) => (
              <button
                key={landmark.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View ${landmark.title}`}
                className="group relative aspect-[1.6] min-h-0 overflow-hidden rounded-lg bg-[#efeade] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber md:aspect-auto"
              >
                {landmark.imageUrl ? (
                  <Image
                    src={landmark.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
              </button>
            ))}
            {lowerLandmarks.length ? (
              <div className="grid min-h-0 grid-cols-2 gap-3">
                {lowerLandmarks.map(({ landmark, index }) => (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View ${landmark.title}`}
                    className="group relative aspect-[0.75] min-h-0 overflow-hidden rounded-lg bg-[#efeade] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber md:aspect-auto"
                  >
                    {landmark.imageUrl ? (
                      <Image
                        src={landmark.imageUrl}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 50vw, 200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <h3 className="mt-4 font-serif text-2xl font-normal sm:text-3xl">
        {activeLandmark.title}
      </h3>
      <p className="mt-3 max-w-4xl font-sans text-base leading-7 text-forest/75 sm:text-lg sm:leading-[1.6]">
        {activeLandmark.description}
      </p>
    </section>
  );
}
