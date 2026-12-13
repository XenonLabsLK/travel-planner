import Image from "next/image";

export function LotusPageBreaker({
  className = "",
  bare = false,
  compact = false,
}: {
  className?: string;
  /** Drop the built-in vertical padding so the page rhythm controls the gaps. */
  bare?: boolean;
  /** Halve the surrounding gap when the divider feels too loose. */
  compact?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto w-full max-w-[1140px] px-6 ${
        bare ? "" : "pt-16 pb-4 sm:pt-20 sm:pb-6"
      } ${compact ? "-my-[calc(var(--section-gap)/2)]" : ""} ${className}`}
    >
      <Image
        src="/images/Lotus.svg"
        alt=""
        width={1196}
        height={63}
        loading="eager"
        className="h-auto w-full"
      />
    </div>
  );
}