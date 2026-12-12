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
    number: "10",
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
        className="h-5 w-5 text-[#E8832A]"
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
        className="h-5 w-5 text-[#E8832A]"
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
      className="h-5 w-5 text-[#E8832A]"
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
      aria-labelledby="why-praneeth-heading"
      className={`w-full bg-background pt-12 pb-16 sm:pt-16 sm:pb-24 ${className}`}
    >
      <div className="mx-auto max-w-[1140px] px-6">
        {/* Heading + Intro Subtitle */}
        <div className="max-w-[940px]">
          <h2
            id="why-praneeth-heading"
            className="font-serif text-[38px] sm:text-[50px] font-normal leading-[1.12] tracking-tight text-forest"
          >
            Why Travel With
            <br />
            Praneeth
          </h2>

          <p className="mt-7 font-sans text-[17px] sm:text-[18.5px] leading-[1.6] text-text/80">
            Every journey is personally planned and driven by Praneeth—giving you
            the comfort of a private host who knows the island’s quiet roads by
            heart.
          </p>
        </div>

        {/* Bottom 2-Column Content: Left Value List | Right 2x2 Stats Grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* LEFT COLUMN: 3 Icon Rows with Bottom Dividers */}
          <div>
            {VALUE_POINTS.map((point) => (
              <div
                key={point.icon}
                className="flex items-start gap-5 border-b border-border/80 py-6 first:pt-2"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-text/10">
                  <PointIcon type={point.icon} />
                </div>

                <p className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.55] text-text/85">
                  {point.text}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN: 2x2 Stats Grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-11 sm:gap-x-12 sm:gap-y-12">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="flex items-baseline font-serif text-[42px] sm:text-[48px] font-normal leading-none text-forest">
                  <span>{stat.number}</span>
                  {stat.isStar ? (
                    <span
                      className="ml-1.5 inline-block translate-y-[-2px] text-[28px] sm:text-[32px] text-[#E8832A]"
                      aria-label="stars"
                    >
                      ★
                    </span>
                  ) : (
                    <span className="ml-0.5 font-sans text-[28px] sm:text-[32px] font-normal text-[#E8832A]">
                      {stat.accent}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-sans text-[14.5px] sm:text-[15.5px] font-medium leading-[1.35] text-forest">
                  {stat.label}
                </h3>

                <p className="mt-2 max-w-[215px] font-sans text-[12.5px] sm:text-[13px] leading-[1.55] text-text/65">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}