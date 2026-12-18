import Link from "next/link";

interface HeroCtaButtonsProps {
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

export function HeroCtaButtons({
  primaryLabel = "Plan my trip",
  primaryHref = "/contact",
  secondaryLabel = "Explore with us",
  secondaryHref = "/tours",
  className = "",
}: HeroCtaButtonsProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 sm:gap-3.5 ${className}`}
    >
      <Link
        href={primaryHref}
        className="inline-flex h-11 items-center justify-center rounded-full bg-[#C87D28] px-6 font-sans text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#B86F1E] active:scale-[0.98] sm:h-10"
      >
        <span className="leading-none">{primaryLabel}</span>
      </Link>

      <Link
        href={secondaryHref}
        className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 bg-[#1B2620]/85 px-6 font-sans text-sm font-medium text-white/95 backdrop-blur-sm transition-all duration-200 hover:border-white/45 hover:bg-[#1B2620] active:scale-[0.98] sm:h-10"
      >
        <span className="leading-none">{secondaryLabel}</span>
      </Link>
    </div>
  );
}
