import Image from "next/image";
import Link from "next/link";
import type { PlanJourneyImagesData } from "../../sanity/queries/homePage";
import { Container } from "@/components/ui/Container";
import {
  Magnetic,
  Reveal,
  ScrollScale,
} from "@/components/motion/primitives";

interface PlanJourneySectionProps {
  data?: PlanJourneyImagesData | null;
  ctaHref?: string;
  className?: string;
}

export function PlanJourneySection({
  data,
  ctaHref = "/contact",
  className = "",
}: PlanJourneySectionProps) {
  const pillSrc = data?.pillImageUrl;
  const pillAlt =
    data?.pillImageAlt?.trim() ||
    "Aerial view of turquoise waves meeting a sandy beach bordered by tropical forest in Sri Lanka.";
  const bannerSrc = data?.bannerImageUrl;
  const bannerAlt = data?.bannerImageAlt || "";

  return (
    <section
      id="plan"
      aria-labelledby="plan-journey-heading"
      className={`cv-auto w-full bg-background pt-16 pb-20 sm:pt-20 sm:pb-28 ${className}`}
    >
      {/* Top Centered CTA Block */}
      <div className="mx-auto flex max-w-[960px] flex-col items-center px-6 text-center">
        {/* Top Vertical Accent Line + Dot */}
        <Reveal>
          <div
            aria-hidden="true"
            className="flex flex-col items-center text-[#E8832A]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="h-9 w-[1px] bg-current/55" />
          </div>
        </Reveal>

        {/* Edge-to-Edge Pill Photo (from Sanity) */}
        {pillSrc && (
          <Reveal delay={0.05}>
            <div className="relative mt-5 aspect-[3.25/1] w-full max-w-[330px] overflow-hidden rounded-full border border-forest/55 shadow-[0_6px_16px_rgba(0,0,0,0.14)] sm:max-w-[355px]">
              <Image
                src={pillSrc}
                alt={pillAlt}
                fill
                sizes="(max-width: 640px) 330px, 355px"
                className="object-cover"
              />
            </div>
          </Reveal>
        )}

        {/* 3-Line Balanced Serif Headline */}
        <Reveal delay={0.1}>
          <h2
            id="plan-journey-heading"
            className="mt-10 max-w-[760px] font-serif text-[30px] font-normal leading-[1.18] tracking-tight text-forest sm:text-[46px] lg:text-[52px]"
          >
            2,500 Years of History, Endless Mountain Trails, and Untamed Wildlife
            Are Waiting for You...
          </h2>
        </Reveal>

        {/* 3-Line Supporting Copy */}
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-[530px] font-sans text-[16px] leading-[1.58] text-text/75 sm:text-[18.5px]">
            Tell me what you’d love to see and how many days you have, and we’ll
            shape an unhurried route together across the island.
          </p>
        </Reveal>

        {/* Pill CTA Button */}
        <Magnetic className="mt-10 block w-full sm:inline-block sm:w-auto" strength={6}>
          <Link
            href={ctaHref}
            className="inline-flex w-full min-w-[235px] items-center justify-center rounded-full border border-forest/65 bg-[#EBC69B] px-9 py-3 font-sans text-[15px] font-normal text-forest transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E2B786] hover:shadow-[var(--shadow-card)] active:translate-y-0 sm:w-auto"
          >
            Plan my Journey
          </Link>
        </Magnetic>
      </div>

      {/* Bottom Wide Scenic Banner Card (from Sanity) */}
      {bannerSrc && (
        <Container className="mt-16 sm:mt-20">
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[22px] sm:aspect-[2.35/1] sm:rounded-[28px]">
            <ScrollScale className="absolute inset-0" from={1.12}>
              <Image
                src={bannerSrc}
                alt={bannerAlt}
                fill
                sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 48px), (max-width: 1280px) calc(100vw - 64px), 1216px"
                className="object-cover"
              />
            </ScrollScale>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:p-11">
              <p className="font-serif text-[14px] italic text-[#E8832A] sm:text-[16px]">
                The scenic way there
              </p>
              <p className="mt-1 font-serif text-[15px] italic leading-snug text-white/95 sm:text-[18.5px]">
                Early mist over the central highlands — somewhere between Kandy
                and Ella.
              </p>
            </div>
          </div>
        </Container>
      )}
    </section>
  );
}
