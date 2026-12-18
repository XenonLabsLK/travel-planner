import { formatPrice } from "@/lib/tour-utils";
import { TourEnquireButton } from "@/components/tours/detail/TourEnquireButton";
import { TourIcon, type TourIconName } from "@/components/tours/detail/TourIcon";

const sans = "font-[family-name:var(--font-dm-sans)]";

type Props = {
  duration: string;
  groupSize: string;
  pickupRegion: string;
  fromPrice?: number | null;
  currency?: string | null;
  tourTitle: string;
  enquiryMessage: string;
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
  tourTitle,
  enquiryMessage,
}: Props) {
  const values = { duration, groupSize, pickupRegion };
  const price = formatPrice(fromPrice, currency);

  return (
    <div
      id="tour-overview-card"
      className="rounded-[20px] border border-border bg-white"
    >
      <div className="px-5 pt-5 pb-4">
        <h2 className="font-serif text-lg font-semibold text-forest">
          Tour Overview
        </h2>

        {price ? (
          <>
            <p className={`mt-4 ${sans} text-[11px] font-medium tracking-[0.12em] text-forest/50 uppercase`}>
              From
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-2">
              <span className="font-serif text-[40px] leading-none font-semibold text-forest">
                {price}
              </span>
              <span className={`${sans} text-xs text-forest/55`}>
                per person
              </span>
            </p>
          </>
        ) : (
          <>
            <p className={`mt-4 ${sans} text-[11px] font-medium tracking-[0.12em] text-forest/50 uppercase`}>
              Pricing
            </p>
            <p className="mt-1 font-serif text-2xl leading-tight font-semibold text-forest">
              Price on request
            </p>
            <p className={`mt-1 ${sans} text-xs leading-5 text-forest/55`}>
              Contact Praneeth for a quote.
            </p>
          </>
        )}
      </div>

      <dl className="border-t border-border px-5">
        {overviewRows.map(({ key, label, icon }) => (
          <div
            key={key}
            className="flex items-start gap-3 border-b border-border/70 py-3 last:border-b-0"
          >
            <TourIcon
              name={icon}
              className="mt-0.5 size-4 shrink-0 text-amber"
            />
            <div className="min-w-0">
              <dt className={`${sans} text-[11px] tracking-[0.1em] text-forest/50 uppercase`}>
                {label}
              </dt>
              <dd className={`${sans} text-sm leading-5 font-medium text-forest`}>
                {values[key]}
              </dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="p-4">
        <TourEnquireButton
          tourTitle={tourTitle}
          message={enquiryMessage}
          className={`inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-amber ${sans} text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber/90 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
        >
          <TourIcon name="beach" />
          Enquire Now
        </TourEnquireButton>
      </div>
    </div>
  );
}
