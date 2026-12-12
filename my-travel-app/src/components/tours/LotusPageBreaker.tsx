import Image from "next/image";

export function LotusPageBreaker({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-[1140px] px-6 pt-16 pb-4 sm:pt-20 sm:pb-6"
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