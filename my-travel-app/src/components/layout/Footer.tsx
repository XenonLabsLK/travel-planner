import Link from "next/link";
import Image from "next/image";
import {
  destinationLinks,
  exploreLinks,
  socialLinks,
  type FooterLink,
  type SocialLink,
} from "@/data/footer-links";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  CONTACT_WHATSAPP,
  whatsappLink,
} from "@/lib/tour-utils";

export function Footer() {
  const whatsappHref = whatsappLink(
    "Hi Praneeth! I'd like to plan a Sri Lanka trip.",
    CONTACT_WHATSAPP,
  );

  return (
    <footer className="min-w-0 w-full bg-forest text-background">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.6fr_0.7fr_0.85fr_0.7fr_1fr] lg:gap-10 lg:px-0 lg:py-16">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-serif text-3xl font-semibold"
          >
            <Image
              src="/logos/travel-with-praneeth-dark-v2.png"
              alt=""
              width={64}
              height={64}
              sizes="64px"
              quality={90}
              className="h-16 w-16 object-contain"
            />
            Travel with Praneeth
          </Link>
          <p className="mt-6 max-w-md font-[family-name:var(--font-dm-sans)] text-base leading-7 text-background/80">
            Private Sri Lanka trips from Sigiriya with your own local driver.
            Praneeth drives you personally, with licensed guides arranged at
            cultural sites — unhurried, flexible, and planned around you.
          </p>
        </div>

        <FooterColumn heading="EXPLORE" links={exploreLinks} />
        <FooterColumn
          heading="DESTINATIONS"
          links={destinationLinks}
          trailing={{ label: "All destinations →", href: "/destinations" }}
        />
        <SocialColumn heading="FIND US" links={socialLinks} />

        <div>
          <h2 className="font-[family-name:var(--font-dm-sans)] text-sm font-bold tracking-[0.08em]">
            CONTACT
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
            {whatsappHref ? (
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-amber"
                >
                  WhatsApp
                </a>
              </li>
            ) : null}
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
  links,
  trailing,
}: {
  heading: string;
  links: FooterLink[];
  trailing?: FooterLink;
}) {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-dm-sans)] text-sm font-bold tracking-[0.08em]">
        {heading}
      </h2>
      <ul className="mt-5 space-y-3 font-[family-name:var(--font-dm-sans)] text-base text-background/80">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-amber"
            >
              {link.label}
            </Link>
          </li>
        ))}
        {trailing ? (
          <li>
            <Link
              href={trailing.href}
              className="text-background/60 transition-colors hover:text-amber"
            >
              {trailing.label}
            </Link>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

function SocialColumn({
  heading,
  links,
}: {
  heading: string;
  links: SocialLink[];
}) {
  return (
    <div>
      <h2 className="font-[family-name:var(--font-dm-sans)] text-sm font-bold tracking-[0.08em]">
        {heading}
      </h2>
      <ul className="mt-5 space-y-3 font-[family-name:var(--font-dm-sans)] text-base text-background/80">
        {links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-amber"
              >
                {link.label}
              </a>
            ) : (
              <span className="text-background/50">{link.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
