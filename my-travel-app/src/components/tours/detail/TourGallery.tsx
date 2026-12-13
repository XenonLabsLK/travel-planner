import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import type { SanityImageValue } from "@/sanity/queries/tours";

export function TourGallery({ images }: { images: SanityImageValue[] }) {
  if (images.length === 0) return null;

  const [main, ...rest] = images;
  const row = rest.slice(0, 3);

  return (
    <section
      aria-labelledby="gallery-heading"
      className="mx-auto w-full max-w-[900px] px-5 sm:px-8"
    >
      <h2
        id="gallery-heading"
        className="text-center font-serif text-3xl font-semibold text-forest"
      >
        Miles of Memories.
      </h2>
      <div className="section-content-gap grid gap-1">
        <div className="relative aspect-[2.02] overflow-hidden rounded-tl-[48px]">
          <SanityImageFrame
            image={main}
            width={1600}
            height={800}
            sizes="(max-width: 900px) 100vw, 900px"
            className="absolute inset-0"
          />
        </div>
        {row.length > 0 ? (
          <div className="grid grid-cols-3 gap-1 sm:grid-cols-[29fr_32fr_38fr]">
            {row.map((image, index) => (
              <div
                key={`${image.asset._ref}-${index}`}
                className={`relative h-32 overflow-hidden sm:h-52 lg:h-[275px] ${
                  index === 2 ? "rounded-br-[48px] sm:rounded-br-[72px]" : ""
                }`}
              >
                <SanityImageFrame
                  image={image}
                  width={900}
                  height={700}
                  sizes="(max-width: 900px) 34vw, 340px"
                  className="absolute inset-0"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
