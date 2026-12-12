import Image from "next/image";

export function LotusPageBreaker({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto my-5 w-full max-w-[1075px] px-6 py-6 sm:py-8 ${className}`}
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
