import type { HomeTourCarouselItem } from "@/sanity/queries/tours";
import { SectionFooterBar } from "../ui/SectionFooterBar";
import { PrivateToursCarousel } from "../tours/PrivateToursCarousel";
import { RevealBlur } from "@/components/motion/primitives";

interface PrivateToursSectionProps {
  tours: HomeTourCarouselItem[];
  headingPrefix?: string;
  highlightedWord?: string;
  headingSuffix?: string;
  description?: string;
  className?: string;
}

export function PrivateToursSection({
  tours,
  headingPrefix = "Private Tours shaped by your",
  highlightedWord = "pace",
  headingSuffix = ", not checklists",
  description = "Whether you have a quiet morning around Sigiriya or a full week across Sri Lanka, each private tour is planned around daylight, seasonal roads, and unhurried time on the ground.",
  className = "",
}: PrivateToursSectionProps) {
  return (
    <section
      id="tours"
      aria-labelledby="private-tours-heading"
      className={`w-full bg-background pt-16 pb-4 sm:pt-20 sm:pb-6 ${className}`}
    >
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="max-w-[820px]">
          <RevealBlur>
            <h2
              id="private-tours-heading"
              className="font-serif text-[38px] font-normal leading-[1.18] tracking-tight text-forest sm:text-[50px]"
            >
              {headingPrefix}{" "}
              <span className="ml-1 italic text-[#E8832A]">{highlightedWord}</span>
              {headingSuffix}
            </h2>
          </RevealBlur>

          <RevealBlur delay={0.1}>
            <p className="mt-7 font-sans text-[17px] leading-[1.65] text-text/80 sm:text-[18.5px]">
              {description}
            </p>
          </RevealBlur>
        </div>
      </div>

      {/* 3-Frame Arch Carousel */}
      <RevealBlur delay={0.15}>
        <PrivateToursCarousel tours={tours} />
      </RevealBlur>

      {/* Section Footer Bar */}
      <div className="mx-auto max-w-[1140px] px-6">
        <SectionFooterBar
          note="Private guiding · Clear inclusions · Unhurried timing"
          ctaLabel="See all private Tours"
          ctaHref="/tours"
        />
      </div>
    </section>
  );
}
