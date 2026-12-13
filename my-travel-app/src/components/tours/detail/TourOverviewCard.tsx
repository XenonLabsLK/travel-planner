import Link from "next/link";
import type { ReactNode } from "react";
import { formatPrice, mapQuery } from "@/lib/tour-utils";
import { TourIcon, type TourIconName } from "@/components/tours/detail/TourIcon";

const sans = "font-[family-name:var(--font-dm-sans)]";

export function CtaLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

type Props = {
  duration: string;
  groupSize: string;
  pickupRegion: string;
  fromPrice?: number | null;
  currency?: string | null;
  bookHref: string;
  enquireHref: string;
};

const overviewRows: {
  key: "duration" | "groupSize" | "pickupRegion";
  label: string;
  icon: TourIconName;
}[] = [
  { key: "duration", label: "Duration", icon: "calendar" },
  { key: "groupSize", label: "Group Size", icon: "users" },
  { key: "pickupRegion", label: "Transit & Pick-up", icon: "pin" },
];

export function TourOverviewCard({
  duration,
  groupSize,
  pickupRegion,
  fromPrice,
  currency,
  bookHref,
  enquireHref,
}: Props) {
  const values = { duration, groupSize, pickupRegion };
  const price = formatPrice(fromPrice, currency);

  return (
    <div className="rounded-[20px] border border-border bg-white p-4 shadow-[0_10px_30px_rgba(35,49,40,0.08)] sm:p-5">
      <h2 className="font-serif text-xl font-semibold text-forest">Tour Overview</h2>
      <dl className="mt-4 space-y-3">
        {overviewRows.map(({ key, label, icon }) => (
          <div key={key} className="flex items-start gap-3">
            <TourIcon name={icon} className="mt-0.5 size-4 shrink-0 text-forest/70" />
            <div>
              <dt className={`${sans} text-sm font-semibold text-forest`}>{label}</dt>
              <dd className={`${sans} text-xs leading-5 text-forest/65`}>{values[key]}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="mt-4 border-t border-border pt-4">
        {price ? (
          <>
            <p className={`${sans} text-[11px] font-medium uppercase tracking-[0.1em] text-forest/55`}>
              From
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-2">
              <span className="font-serif text-3xl leading-none font-semibold text-forest sm:text-4xl">
                {price}
              </span>
              <span className={`${sans} text-xs text-forest/60`}>per person</span>
            </p>
          </>
        ) : (
          <>
            <p className={`${sans} text-[11px] font-medium uppercase tracking-[0.1em] text-forest/55`}>
              Pricing
            </p>
            <p className="mt-1 font-serif text-xl leading-tight font-semibold text-forest">
              Price on request
            </p>
            <p className={`mt-1 ${sans} text-xs leading-5 text-forest/60`}>
              Contact Praneeth for a quote.
            </p>
          </>
        )}
      </div>

      <div className="mt-4 space-y-2.5">
        {price ? (
          <CtaLink
            href={bookHref}
            className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber ${sans} text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
          >
            <TourIcon name="calendar" />
            Book This Tour
          </CtaLink>
        ) : null}
        <CtaLink
          href={enquireHref}
          className={
            price
              ? `inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background ${sans} text-sm font-semibold text-forest transition-colors hover:border-forest/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`
              : `inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber ${sans} text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`
          }
        >
          <TourIcon name="beach" />
          Enquire Now
        </CtaLink>
      </div>
    </div>
  );
}

export function TourMap({ locationLabel }: { locationLabel: string }) {
  const destination = mapQuery(locationLabel);
  const query = encodeURIComponent(destination);

  return (
    <div className="relative mt-4 h-[210px] overflow-hidden rounded-2xl border border-border bg-white">
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${query}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 ${sans} text-xs font-medium text-[#1a73e8] shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
      >
        Open in Maps
        <span aria-hidden="true">↗</span>
      </a>
      <iframe
        title={`Map of ${destination}`}
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0"
      />
    </div>
  );
}
