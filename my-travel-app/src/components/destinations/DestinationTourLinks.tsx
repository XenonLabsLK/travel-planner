import {
  DESTINATION_TILE_ROW_CLASS,
  DestinationTileLink,
} from "@/components/destinations/DestinationTileLink";
import { Reveal } from "@/components/motion/primitives";
import type { DestinationTourLink } from "@/sanity/queries/destinations";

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
      <Reveal>
        <h2
          id="tours-that-visit-heading"
          className="font-serif text-[22px] font-normal leading-tight sm:text-[26px]"
        >
          Tours that visit {destinationTitle}
        </h2>
      </Reveal>
      <ul className={DESTINATION_TILE_ROW_CLASS}>
        {visibleTours.map((tour, index) => (
          <DestinationTileLink
            key={tour._id}
            index={index}
            href={`/tours/${tour.slug}`}
            title={tour.title}
            image={
              tour.featuredImage
                ? {
                    ...tour.featuredImage,
                    alt: tour.featuredImage.alt ?? tour.title,
                  }
                : null
            }
          />
        ))}
      </ul>
    </section>
  );
}
