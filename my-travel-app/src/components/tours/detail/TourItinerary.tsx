import { perfectLabel } from "@/lib/tour-utils";
import type { TourItineraryStep } from "@/sanity/queries/tourDetail";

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
          // "Day 7" → big 07; "Start" / "Stop 2" / "Late afternoon" keep the
          // same numeral design using the chapter position.
          const dayMatch = /^day\s*(\d+)\b(.*)$/i.exec(step.timeOrDay.trim());
          const chapterNumber =
            dayMatch?.[1]?.padStart(2, "0") ??
            String(index + 1).padStart(2, "0");
          const dayQualifier =
            dayMatch?.[2]?.replace(/^[\s·:–-]+/, "").trim() || null;
          const rawLabel = dayMatch ? null : step.timeOrDay;

          return (
            <li
              key={`${step.timeOrDay}-${step.title}`}
              className="group border-t border-border/70 py-8 first:border-t-0 first:pt-0 last:pb-0"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-8">
                {/* Chapter number + day label */}
                <div className="flex shrink-0 items-center gap-3 sm:w-[190px] sm:justify-end sm:text-right">
                  <div className="flex flex-col items-start sm:items-end">
                    {rawLabel ? (
                      <span
                        className={`${sans} text-[11px] font-semibold tracking-[0.14em] text-forest/45 uppercase`}
                      >
                        {rawLabel}
                      </span>
                    ) : null}

                    {dayQualifier ? (
                      <span
                        className={`${sans} text-[10px] font-semibold tracking-[0.14em] text-forest/45 uppercase`}
                      >
                        {dayQualifier}
                      </span>
                    ) : null}

                    <span
                      aria-hidden="true"
                      className="font-serif text-4xl leading-none font-normal text-amber/60 tabular-nums transition-colors duration-300 group-hover:text-amber sm:text-5xl"
                    >
                      {chapterNumber}
                    </span>
                  </div>
                </div>

                {/* Chapter body */}
                <div className="min-w-0 max-w-[640px]">
                  <h3 className="font-serif text-xl leading-snug font-semibold text-forest sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className={`mt-2 ${sans} text-sm leading-7 text-forest/65`}>
                    {step.description}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
