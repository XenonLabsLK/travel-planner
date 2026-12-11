import Image from "next/image";

export function LotusPageBreaker() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-[1075px] px-6 py-20 sm:py-24"
    >
      <Image
        src="/images/lotus-page-breaker.svg"
        alt=""
        width={1075}
        height={64}
        loading="eager"
        className="h-auto w-full"
      />
    </div>
  );
}
