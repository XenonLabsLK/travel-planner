import {
  DESTINATION_TILE_ROW_CLASS,
  DestinationTileLink,
} from "@/components/destinations/DestinationTileLink";
import type { TourSummary } from "@/sanity/queries/tourDetail";

export function RelatedTours({ tours }: { tours: TourSummary[] }) {
  if (tours.length === 0) return null;

  return (
    <section
      aria-labelledby="related-heading"
      className="mx-auto w-full max-w-[1180px] px-5 sm:px-8"
    >
      <h2
        id="related-heading"
        className="font-serif text-3xl font-semibold text-forest"
      >
        Explore More Adventures
      </h2>

      <ul className={`section-content-gap ${DESTINATION_TILE_ROW_CLASS}`}>
        {tours.map((tour) => (
          <DestinationTileLink
            key={tour._id}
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
