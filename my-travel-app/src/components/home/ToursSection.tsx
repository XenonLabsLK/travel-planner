interface PrivateToursSectionProps {
  headingPrefix?: string;
  highlightedWord?: string;
  headingSuffix?: string;
  description?: string;
  className?: string;
}

export function PrivateToursSection({
  headingPrefix = "Private Tours shaped by your",
  highlightedWord = "pace",
  headingSuffix = ", not checklists",
  description = "Whether you have a quiet morning around Sigiriya or a full week across the island, each route is planned around daylight, seasonal roads, and unhurried time on the ground.",
  className = "",
}: PrivateToursSectionProps) {
  return (
    <section
      aria-labelledby="private-tours-heading"
      className={`w-full bg-background pt-0 pb-10 sm:pt-2 sm:pb-12 ${className}`}
    >
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="max-w-[820px]">
          <h2
            id="private-tours-heading"
            className="font-serif text-[38px] sm:text-[50px] font-normal leading-[1.18] tracking-tight text-forest"
          >
            {headingPrefix}{" "}
            <span className="ml-1 italic text-[#E8832A]">{highlightedWord}</span>
            {headingSuffix}
          </h2>

          <p className="mt-7 font-sans text-[17px] sm:text-[18.5px] leading-[1.65] text-text/80">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}