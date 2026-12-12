import Image from "next/image";

export function SigiriyaMaiden({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <Image
        src="/images/SigiriyaMaiden.svg"
        alt=""
        width={235}
        height={270}
        className="h-auto w-full object-contain"
      />
    </div>
  );
}