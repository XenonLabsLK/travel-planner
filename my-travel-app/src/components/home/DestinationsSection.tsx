import Image from "next/image";
import Link from "next/link";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "@/sanity/client";
import type { DestinationCardItem } from "@/sanity/queries/destinations";
import { SectionFooterBar } from "../ui/SectionFooterBar";
import { LotusPageBreaker } from "../tours/LotusPageBreaker";

const builder = createImageUrlBuilder(client);

function urlFor(source: NonNullable<DestinationCardItem["image"]>) {
  return builder.image(source);
}

interface DestinationsSectionProps {
  destinations: DestinationCardItem[];
}

export function DestinationsSection({ destinations }: DestinationsSectionProps) {
  return (
    <section
      aria-labelledby="destinations-heading"
      className="w-full bg-background pt-1 pb-6 sm:pt-2 sm:pb-8"
    >
      <div className="mx-auto max-w-[1140px] px-6">
        {/* Static Section Header */}
        <div className="max-w-[760px]">
          <h2
            id="destinations-heading"
            className="font-serif text-[38px] sm:text-[50px] font-normal leading-[1.14] tracking-tight text-forest"
          >
            Destinations from misty tea hills to warm salt air
          </h2>
          <p className="mt-5 max-w-[660px] font-sans text-[18px] sm:text-[20px] leading-[1.6] text-text/80">
            Every region holds its own tempo—from ancient stone fortresses and
            elephant reserves to misty hill trails and coastal breezes.
          </p>
        </div>

        {/* Dynamic Destination Cards */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-3 md:items-stretch md:gap-9">
          {destinations.map((item, index) => {
            // Card 0: Tall Arch | Card 1: Medium Rounded | Card 2: Tall Rounded
            const frameStyle =
              index === 0
                ? "aspect-[3/3.65] rounded-t-full rounded-b-[14px]"
                : index === 1
                ? "aspect-[3/3.25] rounded-[14px]"
                : "aspect-[3/3.65] rounded-[14px]";

            const href = item.slug
              ? `/destinations/${item.slug}`
              : "/destinations";

            const imageUrl = item.image
              ? urlFor(item.image).width(800).height(980).quality(85).auto("format").url()
              : null;

            return (
              <article key={item._id} className="group flex flex-col">
                {/* Image Frame */}
                <Link
                  href={href}
                  className={`relative mt-auto block w-full overflow-hidden bg-border/40 ${frameStyle}`}
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={item.image?.alt || item.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-text/50">
                      No image available
                    </div>
                  )}
                </Link>

                {/* Text & CTA Block */}
                <div className="flex flex-col pt-6 md:min-h-[215px]">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-amber">
                    {item.region}
                  </span>

                  <h3 className="mt-2 font-serif text-[28px] sm:text-[31px] font-normal leading-[1.2] text-forest">
                    <Link
                      href={href}
                      className="transition-colors hover:text-amber"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="mt-3 font-sans text-[15.5px] leading-[1.62] text-text/75">
                    {item.summary}
                  </p>

                  <div className="mt-auto pt-6">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 border-b border-[#FF8000]/70 pb-0.5 text-[14px] font-medium leading-tight text-black transition-colors hover:border-[#FF8000]"
                    >
                      <span>Explore the place</span>
                      <span
                        aria-hidden="true"
                        className="font-semibold leading-none text-[#FF8000] transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Section Footer Bar */}
        <SectionFooterBar
          note="Four regions across the dry zone, central hills, and southern coast."
          ctaLabel="Browse all Destinations"
          ctaHref="/destinations"
        />
      </div>
      <LotusPageBreaker />
    </section>
  );
}