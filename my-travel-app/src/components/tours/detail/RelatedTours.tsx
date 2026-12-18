import Link from "next/link";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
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

      <ul className="section-content-gap grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => (
          <li key={tour._id} className="group min-w-0">
            <Link
              href={`/tours/${tour.slug}`}
              className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-border/30">
                <SanityImageFrame
                  image={tour.featuredImage ?? undefined}
                  width={800}
                  height={600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
                  className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <h3 className="mt-3 font-serif text-xl leading-snug text-forest transition-colors duration-300 group-hover:text-amber">
                {tour.title}
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
