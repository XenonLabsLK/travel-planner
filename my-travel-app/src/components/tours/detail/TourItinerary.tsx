import { perfectLabel } from "@/lib/tour-utils";
import type { TourItineraryStep } from "@/sanity/queries/tourDetail";
import { TourIcon, tourIconName } from "@/components/tours/detail/TourIcon";

const sans = "font-[family-name:var(--font-dm-sans)]";

export function TourItinerary({
  steps,
  duration,
}: {
  steps: TourItineraryStep[];
  duration: string;
}) {
  return (
    <section aria-labelledby="itinerary-heading" className="relative">
      <h2
        id="itinerary-heading"
        className="font-serif text-2xl leading-tight font-semibold text-forest sm:text-[28px]"
      >
        Your Perfect {perfectLabel(duration)}
      </h2>
      <ol className="section-content-gap">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          return (
            <li
              key={`${step.timeOrDay}-${step.title}`}
              className={`relative grid grid-cols-[18px_1fr] gap-x-2 sm:grid-cols-[18px_90px_16px_1fr] sm:gap-x-2 ${
                isLast ? "" : "pb-8"
              }`}
            >
              {isLast ? null : (
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-[20px] -bottom-[2px] w-px -translate-x-1/2 bg-amber"
                />
              )}
              <span className="relative block w-[18px] self-stretch" aria-hidden="true">
                <span className="absolute top-0.5 left-0 size-[18px] rounded-full border-2 border-amber bg-background" />
                <span className="absolute top-[7px] left-[5px] size-2 rounded-full bg-amber" />
              </span>
              <p className={`${sans} text-sm font-medium text-forest sm:pt-0.5`}>
                {step.timeOrDay}
              </p>
              <TourIcon
                name={tourIconName(step.icon)}
                className="mt-0.5 hidden size-4 text-forest/75 sm:block"
              />
              <div className="col-start-2 mt-1 sm:col-start-4 sm:mt-0">
                <h3 className="font-serif text-base leading-snug font-semibold text-forest">
                  {step.title}
                </h3>
                <p className={`mt-1 pr-5 ${sans} text-justify text-sm leading-6 text-forest/65`}>
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
