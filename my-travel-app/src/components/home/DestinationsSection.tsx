import type { DestinationCardItem } from "@/sanity/queries/destinations";
import { SectionFooterBar } from "../ui/SectionFooterBar";
import { LotusPageBreaker } from "../tours/LotusPageBreaker";
import { Reveal } from "@/components/motion/primitives";
import { DestinationsShowcase } from "./DestinationsShowcase";

interface DestinationsSectionProps {
  destinations: DestinationCardItem[];
}

export function DestinationsSection({ destinations }: DestinationsSectionProps) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="w-full bg-background pt-16 pb-6 sm:pt-20 sm:pb-8"
    >
      <div className="mx-auto max-w-[1140px] px-6">
        {/* Static Section Header */}
        <div className="max-w-[760px]">
          <Reveal>
            <h2
              id="destinations-heading"
              className="font-serif text-[38px] font-normal leading-[1.14] tracking-tight text-forest sm:text-[50px]"
            >
              Destinations from misty tea hills to warm salt air
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[660px] font-sans text-[18px] leading-[1.6] text-text/80 sm:text-[20px]">
              Every region holds its own tempo—from ancient stone fortresses and
              elephant reserves to misty hill trails and coastal breezes.
            </p>
          </Reveal>
        </div>

        {/* Tablet/mobile stacking deck · desktop stage + index */}
        <DestinationsShowcase destinations={destinations} />

        {/* Section Footer Bar */}
        <SectionFooterBar
          note="Four regions across the dry zone, central hills, and southern coast."
          ctaLabel="Browse all Destinations"
          ctaHref="/destinations"
          centerOnMobile
        />
      </div>
      <LotusPageBreaker />
    </section>
  );
}
