import Link from "next/link";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { formatPrice, shortDuration } from "@/lib/tour-utils";
import type { TourSummary } from "@/sanity/queries/tourDetail";

const sans = "font-[family-name:var(--font-dm-sans)]";

export function RelatedTours({ tours }: { tours: TourSummary[] }) {
  if (tours.length === 0) return null;

  return (
    <section
      aria-labelledby="related-heading"
      className="mx-auto w-full max-w-[1180px] px-5 sm:px-8"
    >
      <h2 id="related-heading" className="font-serif text-3xl font-semibold text-forest">
        Explore More Adventures
      </h2>
      <ul className="section-content-gap grid gap-6 md:grid-cols-3">
        {tours.map((tour) => (
          <li
            key={tour._id}
            className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-[0_2px_14px_rgba(35,49,40,0.05)]"
          >
            <div className="relative aspect-[2.3] overflow-hidden">
              <SanityImageFrame
                image={tour.featuredImage ?? undefined}
                width={800}
                height={350}
                sizes="(max-width: 768px) 100vw, 380px"
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="font-serif text-lg leading-snug font-semibold text-forest">
                <Link
                  href={`/tours/${tour.slug}`}
                  className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {tour.title}
                </Link>
              </h3>
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className={`flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 ${sans} text-xs text-forest/65`}>
                  <span>{shortDuration(tour.duration)}</span>
                  <span>{formatPrice(tour.fromPrice, tour.currency) ?? "Price on request"}</span>
                </p>
                <Link
                  href={`/tours/${tour.slug}`}
                  aria-label={`Explore ${tour.title}`}
                  className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-amber text-forest transition-transform hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  <svg
                    aria-hidden="true"
                    className="size-3.5 translate-x-px"
                    viewBox="0 0 12 16"
                    fill="none"
                  >
                    <path
                      d="m3 2 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
