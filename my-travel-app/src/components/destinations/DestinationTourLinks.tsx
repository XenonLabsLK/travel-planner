import Link from "next/link";
import type { DestinationTourLink } from "@/sanity/queries/destinations";

const sans = "font-[family-name:var(--font-dm-sans)]";

export function DestinationTourLinks({
  tours,
  destinationTitle,
}: {
  tours: DestinationTourLink[];
  destinationTitle: string;
}) {
  const visibleTours = tours.slice(0, 3);
  if (visibleTours.length === 0) return null;

  return (
    <section aria-labelledby="tours-that-visit-heading" className="mt-12 sm:mt-16">
      <h2
        id="tours-that-visit-heading"
        className="font-serif text-[22px] font-normal leading-tight sm:text-[26px]"
      >
        Tours that visit {destinationTitle}
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {visibleTours.map((tour) => (
          <Link
            key={tour._id}
            href={`/tours/${tour.slug}`}
            className={`${sans} inline-flex min-h-9 items-center rounded-full border border-forest/20 bg-white px-3.5 text-sm font-medium text-forest transition-colors hover:border-amber hover:bg-amber/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:min-h-10 sm:px-4`}
          >
            {tour.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
