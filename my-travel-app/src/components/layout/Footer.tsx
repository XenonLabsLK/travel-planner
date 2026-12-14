import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
} from "@/lib/tour-utils";

const destinations = ["Sigiriya", "Kandy", "Dambulla", "Ella", "Polonnaruwa"];
const channels = ["Facebook", "Instagram", "TripAdvisor"];

export function Footer() {
  return (
    <footer className="min-w-0 w-full bg-forest text-background">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.7fr_0.85fr_0.85fr_0.9fr] lg:gap-12 lg:px-0 lg:py-16">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-serif text-3xl font-semibold"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-background font-[family-name:var(--font-dm-sans)] text-lg font-semibold text-amber">
              P
            </span>
            Travel with Praneeth
          </Link>
          <p className="mt-6 max-w-md font-[family-name:var(--font-dm-sans)] text-base leading-7 text-background/80">
            Private Sri Lanka trips from Sigiriya with your own local driver.
            Praneeth drives you personally, with licensed guides arranged at
            cultural sites — unhurried, flexible, and planned around you.
          </p>
        </div>

        <FooterColumn heading="DESTINATIONS" items={destinations} />
        <FooterColumn heading="FIND US" items={channels} />

        <div>
          <h2 className="font-[family-name:var(--font-dm-sans)] text-sm font-bold tracking-[0.08em]">
            SUPPORT &amp; CONCIERGE
          </h2>
          <ul className="mt-5 space-y-3 font-[family-name:var(--font-dm-sans)] text-sm text-background/80">
            <li>
              <a
                href={`tel:${CONTACT_PHONE}`}
                className="inline-flex items-center gap-2 text-base text-background transition-colors hover:text-amber"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
                </svg>
                {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="transition-colors hover:text-amber"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="pt-1 text-background/65">
              Sigiriya, Sri Lanka · Private tourist driver
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 border-t border-background/15 px-5 py-7 font-[family-name:var(--font-dm-sans)] text-sm text-background/85 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-0">
        <p>© 2026 Travel with Praneeth. All Rights Reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span>Crafted with 💚 by xenonLabsLK</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  heading,
  items,
}: {
  heading: string;
  items: string[];
}) {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-dm-sans)] text-sm font-bold tracking-[0.08em]">
        {heading}
      </h2>
      <ul className="mt-5 space-y-3 font-[family-name:var(--font-dm-sans)] text-base text-background/80">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
