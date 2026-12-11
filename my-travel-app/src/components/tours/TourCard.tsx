import Link from "next/link";
import { toursPageCopy } from "@/data/toursPage";
import type { SanityImageValue, TourCardData } from "@/sanity/queries/tours";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";

type TourCardProps = {
  tour: TourCardData;
};

export function TourCard({ tour }: TourCardProps) {
  const images = [
    { image: tour.featuredImage, key: `${tour._id}-featured` },
    ...(tour.cardImages ?? []).map((image) => ({ image, key: image._key })),
  ]
    .filter((item): item is { image: SanityImageValue; key: string } =>
      Boolean(item.image?.asset),
    )
    .slice(0, 3);

  return (
    <article className="overflow-hidden rounded-[24px] border border-[#E6E3DC] bg-white shadow-[0_1px_2px_rgba(35,49,40,0.06)]">
      <div className="relative aspect-[1.62] overflow-hidden">
        {images.length === 0 ? (
          <SanityImageFrame
            width={900}
            height={556}
            sizes="(max-width: 760px) 100vw, (max-width: 1160px) 50vw, 33vw"
            className="absolute inset-0"
          />
        ) : images.length === 1 ? (
          <SanityImageFrame
            image={images[0].image}
            width={900}
            height={556}
            sizes="(max-width: 760px) 100vw, (max-width: 1160px) 50vw, 33vw"
            className="absolute inset-0"
          />
        ) : (
          <div className="absolute inset-0 grid grid-cols-[1.6fr_1fr] grid-rows-2 gap-px bg-white">
            {images.map((image, index) => (
              <SanityImageFrame
                key={image.key}
                image={image.image}
                width={index === 0 ? 640 : 400}
                height={index === 0 ? 556 : 278}
                sizes="(max-width: 760px) 66vw, 400px"
                className={index === 0 ? "row-span-2" : ""}
              />
            ))}
          </div>
        )}

        <span className="absolute bottom-4 left-4 rounded-full bg-forest/90 px-4 py-2 font-[family-name:var(--font-dm-sans)] text-xs font-medium text-background">
          {tour.duration}
        </span>

        {tour.rating ? (
          <a
            href={tour.rating.sourceUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${tour.rating.value.toFixed(2)} rating from ${tour.rating.source}; view source reviews`}
            className="absolute right-4 top-4 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/95 px-3 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <span className="text-amber" aria-hidden="true">
              ★
            </span>
            {tour.rating.value.toFixed(2)}
          </a>
        ) : null}
      </div>

      <div className="flex min-h-[310px] flex-col p-5 sm:p-6">
        <h3 className="font-serif text-[23px] leading-[1.22] font-semibold text-forest">
          {tour.title}
        </h3>
        <p className="mt-3 line-clamp-3 min-h-[72px] font-[family-name:var(--font-dm-sans)] text-sm leading-6 text-forest/70">
          {tour.summary}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 font-[family-name:var(--font-dm-sans)] text-xs leading-5 text-forest/70">
          <p className="flex min-w-0 items-start gap-2">
            <span className="text-amber" aria-hidden="true">
              ⌖
            </span>
            <span>{tour.locationLabel}</span>
          </p>
          {tour.distinguishingDetail ? (
            <p className="flex min-w-0 items-start gap-2">
              <span className="text-amber" aria-hidden="true">
                ◇
              </span>
              <span>{tour.distinguishingDetail}</span>
            </p>
          ) : null}
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#EAE7E1] pt-5">
          <div>
            <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.08em] text-forest/45">
              FROM
            </p>
            <p className="mt-1 font-[family-name:var(--font-dm-sans)] text-[25px] leading-none font-semibold text-forest">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: tour.currency,
                maximumFractionDigits: 0,
              }).format(tour.fromPrice)}
            </p>
          </div>
          <Link
            href={`/tours/${tour.slug}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-amber px-6 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            {toursPageCopy.cardAction}
          </Link>
        </div>
      </div>
    </article>
  );
}
