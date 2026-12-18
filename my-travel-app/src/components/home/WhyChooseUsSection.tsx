import {
  CountUp,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";

interface ValuePoint {
  icon: "compass" | "users" | "pin";
  text: string;
}

interface StatItem {
  number: string;
  accent: string;
  isStar?: boolean;
  label: string;
  description: string;
}

const VALUE_POINTS: ValuePoint[] = [
  {
    icon: "compass",
    text: "Custom itineraries built around your pace, interests, and budget — never a fixed package.",
  },
  {
    icon: "users",
    text: "Trusted by solo travelers, couples on honeymoon, families, and adventure seekers alike.",
  },
  {
    icon: "pin",
    text: "Flexible pickups from any hotel, airport, or city across Sri Lanka.",
  },
];

const STATS: StatItem[] = [
  {
    number: "250",
    accent: "+",
    label: "Travellers Hosted",
    description:
      "From over 30 countries across Europe, USA, Australia & Asia.",
  },
  {
    number: "5",
    accent: "+",
    label: "Years on the Road",
    description:
      "A decade guiding across every province of Sri Lanka.",
  },
  {
    number: "5",
    accent: "★",
    isStar: true,
    label: "Rated on Google & TripAdvisor",
    description:
      "From over 30 countries across Europe, USA, Australia & Asia.",
  },
  {
    number: "100",
    accent: "%",
    label: "Private Tours Only",
    description:
      "You’ll never share your driver or itinerary with strangers.",
  },
];

function PointIcon({ type }: { type: ValuePoint["icon"] }) {
  if (type === "compass") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 text-amber"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5 8.5 13.8 13.8 8.5 15.5 10.2 10.2 15.5 8.5" />
      </svg>
    );
  }

  if (type === "users") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 text-amber"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-amber"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

interface WhyTravelWithPraneethSectionProps {
  className?: string;
}

export function WhyTravelWithPraneethSection({
  className = "",
}: WhyTravelWithPraneethSectionProps) {
  return (
    <section
      id="why"
      aria-labelledby="why-praneeth-heading"
      className={`relative w-full overflow-hidden bg-forest pt-14 pb-16 text-background sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 ${className}`}
    >
      {/* Decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full border border-background/10 md:-top-24 md:-right-24 md:h-72 md:w-72"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -right-6 h-32 w-32 rounded-full border border-background/10 md:-top-10 md:-right-10 md:h-44 md:w-44"
      />

      <div className="relative mx-auto max-w-[1140px] px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Sticky heading + intro */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <h2
                id="why-praneeth-heading"
                className="font-serif text-[34px] font-normal leading-[1.12] tracking-tight text-background sm:text-[50px]"
              >
                Why Travel With
                <br />
                Praneeth
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 font-sans text-[17px] leading-[1.6] text-background/70 sm:text-[18.5px]">
                Every journey is personally planned and driven by Praneeth—giving
                you the comfort of a private host who knows the island’s quiet
                roads by heart.
              </p>
            </Reveal>
          </div>

          {/* Value rows */}
          <StaggerGroup>
            {VALUE_POINTS.map((point) => (
              <StaggerItem key={point.icon}>
                <div className="flex items-start gap-5 border-b border-background/15 py-6 first:pt-2">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background/10">
                    <PointIcon type={point.icon} />
                  </div>

                  <p className="font-sans text-[15.5px] leading-[1.55] text-background/80 sm:text-[16.5px]">
                    {point.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Full-width stats strip */}
        <StaggerGroup className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-background/15 pt-10 sm:mt-16 sm:grid-cols-4 sm:gap-x-10 sm:pt-12">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="flex items-baseline font-serif text-[34px] font-normal leading-none text-background tabular-nums sm:text-[44px]">
                <CountUp value={stat.number} />
                {stat.isStar ? (
                  <span
                    className="ml-1.5 inline-block translate-y-[-2px] text-[22px] text-amber sm:text-[30px]"
                    aria-label="stars"
                  >
                    ★
                  </span>
                ) : (
                  <span className="ml-0.5 font-sans text-[22px] font-normal text-amber sm:text-[30px]">
                    {stat.accent}
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-sans text-[14.5px] font-medium leading-[1.35] text-background sm:text-[15.5px]">
                {stat.label}
              </h3>

              <p className="mt-2 max-w-[215px] font-sans text-[12.5px] leading-[1.55] text-background/60 sm:text-[13px]">
                {stat.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
