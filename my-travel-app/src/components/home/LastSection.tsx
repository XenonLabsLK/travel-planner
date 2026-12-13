import Image from "next/image";
import Link from "next/link";
import type { PlanJourneyImagesData } from "../../sanity/queries/homePage";
import { Container } from "@/components/ui/Container";

interface PlanJourneySectionProps {
  data?: PlanJourneyImagesData | null;
  ctaHref?: string;
  className?: string;
}

export function PlanJourneySection({
  data,
  ctaHref = "/plan-journey",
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
      aria-labelledby="plan-journey-heading"
      className={`w-full bg-background pt-6 pb-20 sm:pt-8 sm:pb-28 ${className}`}
    >
      {/* Top Centered CTA Block */}
      <div className="mx-auto flex max-w-[960px] flex-col items-center px-6 text-center">
        {/* Top Vertical Accent Line + Dot */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center text-[#E8832A]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          <span className="h-9 w-[1px] bg-current/55" />
        </div>

        {/* Edge-to-Edge Pill Photo (from Sanity) */}
        {pillSrc && (
          <div className="relative mt-5 aspect-[3.25/1] w-full max-w-[330px] overflow-hidden rounded-full border border-forest/55 shadow-[0_6px_16px_rgba(0,0,0,0.14)] sm:max-w-[355px]">
            <Image
              src={pillSrc}
              alt={pillAlt}
              fill
              sizes="(max-width: 640px) 330px, 355px"
              className="object-cover"
            />
          </div>
        )}

        {/* 3-Line Balanced Serif Headline */}
        <h2
          id="plan-journey-heading"
          className="mt-10 max-w-[760px] font-serif text-[34px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.18] tracking-tight text-forest"
        >
          2,500 Years of History, Endless Mountain Trails, and Untamed Wildlife
          Are Waiting for You...
        </h2>

        {/* 3-Line Supporting Copy */}
        <p className="mt-6 max-w-[530px] font-sans text-[16px] sm:text-[18.5px] leading-[1.58] text-text/75">
          Tell me what you’d love to see and how many days you have, and we’ll
          shape an unhurried route together across the island.
        </p>

        {/* Pill CTA Button */}
        <div className="mt-10">
          <Link
            href={ctaHref}
            className="inline-flex min-w-[235px] items-center justify-center rounded-full border border-forest/65 bg-[#EBC69B] px-9 py-3 font-sans text-[15px] font-normal text-forest transition-colors hover:bg-[#E2B786]"
          >
            Plan my Journey
          </Link>
        </div>
      </div>

      {/* Bottom Wide Scenic Banner Card (from Sanity) */}
      {bannerSrc && (
        <Container className="mt-16 sm:mt-20">
          <div className="relative aspect-[16/9] sm:aspect-[2.35/1] w-full overflow-hidden rounded-[22px] sm:rounded-[28px]">
            <Image
              src={bannerSrc}
              alt={bannerAlt}
              fill
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 48px), (max-width: 1280px) calc(100vw - 64px), 1216px"
              className="object-cover"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:p-11">
              <p className="font-serif italic text-[14px] sm:text-[16px] text-[#E8832A]">
                The scenic way there
              </p>
              <p className="mt-1 font-serif italic text-[15px] sm:text-[18.5px] leading-snug text-white/95">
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