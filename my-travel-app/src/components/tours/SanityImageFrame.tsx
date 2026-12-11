import Image from "next/image";
import { getSanityImageUrl } from "@/sanity/image";
import type { SanityImageValue } from "@/sanity/queries/tours";

type SanityImageFrameProps = {
  image?: SanityImageValue | null;
  width: number;
  height: number;
  sizes: string;
  className: string;
  priority?: boolean;
};

export function SanityImageFrame({
  image,
  width,
  height,
  sizes,
  className,
  priority = false,
}: SanityImageFrameProps) {
  const isAbsolutelyPositioned = className.split(/\s+/).includes("absolute");

  return (
    <div
      className={`${isAbsolutelyPositioned ? "" : "relative"} overflow-hidden bg-[#E9E5DD] ${className}`}
    >
      {image?.asset ? (
        <Image
          src={getSanityImageUrl(image, width, height)}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized
          placeholder={image.assetData?.metadata?.lqip ? "blur" : "empty"}
          blurDataURL={image.assetData?.metadata?.lqip}
          className="object-cover"
        />
      ) : (
        <div
          aria-label="Image placeholder"
          className="absolute inset-0 bg-[linear-gradient(135deg,#e9e5dd_25%,#f0ede6_25%,#f0ede6_50%,#e9e5dd_50%,#e9e5dd_75%,#f0ede6_75%)] bg-[length:24px_24px]"
          role="img"
        />
      )}
    </div>
  );
}
