import Link from "next/link";
import { Reveal } from "@/components/motion/primitives";

interface SectionFooterBarProps {
  note: string;
  ctaLabel: string;
  ctaHref: string;
  centerOnMobile?: boolean;
  className?: string;
}

export function SectionFooterBar({
  note,
  ctaLabel,
  ctaHref,
  centerOnMobile = false,
  className = "",
}: SectionFooterBarProps) {
  return (
    <Reveal>
      <div
        className={`mt-16 border-t-2 border-border/90 pt-7 sm:mt-20 sm:pt-8 ${className}`}
      >
        <div
          className={`flex flex-col justify-between gap-5 sm:flex-row sm:items-center ${
            centerOnMobile
              ? "items-center text-center sm:text-left"
              : "items-start"
          }`}
        >
          <p className="font-handwriting text-[22px] sm:text-[26px] font-normal italic tracking-wide text-text/100">
            {note}
          </p>

          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full border border-text/45 bg-[#EFE6D8] px-7 py-3.5 font-sans text-[14.5px] font-medium text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-[#E7DAC6] hover:shadow-[var(--shadow-card)] active:translate-y-0"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </Reveal>
  );
}