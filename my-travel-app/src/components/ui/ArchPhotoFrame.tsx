import Image from "next/image";

interface ArchPhotoFrameProps {
  src: string;
  alt: string;
  leftCaption?: string;
  rightCaption?: string;
  caption?: string;
  showTopAccent?: boolean;
  accentClassName?: string;
  frameClassName?: string;
  align?: "center" | "right";
  className?: string;
  /** Load with the page instead of lazily (use for above-the-fold heroes). */
  priority?: boolean;
  /** Rendered sizes hint for the responsive image. */
  sizes?: string;
  /** Skip Next's optimizer when the source is already optimized (e.g. Sanity CDN). */
  unoptimized?: boolean;
}

export function ArchPhotoFrame({
  src,
  alt,
  leftCaption,
  rightCaption,
  caption,
  showTopAccent = true,
  accentClassName = "mb-16",
  frameClassName = "border border-border/70",
  align = "center",
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 90vw, 420px",
  unoptimized = false,
}: ArchPhotoFrameProps) {
  return (
    <div
      className={`relative ${align === "right" ? "ml-auto" : "mx-auto"} w-full max-w-md ${className}`}
    >

      {/* Top Amber Dot & Vertical Tick */}
      {showTopAccent && (
        <div
          aria-hidden="true"
          className={`relative z-10 mx-auto ${accentClassName} flex flex-col items-center`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          <span className="h-9 w-px bg-amber/70" />
        </div>
      )}

      {/* Arched Photo Container */}
      <div
        className={`relative z-10 mx-auto aspect-[4/4.7] w-[88%] overflow-hidden rounded-t-full ${frameClassName} bg-border/30`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized={unoptimized}
          className="object-cover object-top"
        />
      </div>

      {/* Bottom Left & Right Captions */}
      {caption ? (
        <p className="relative z-10 mx-auto mt-3 w-[88%] text-center font-sans text-[11px] font-medium uppercase tracking-[1.4px] text-forest/65">
          {caption}
        </p>
      ) : (leftCaption || rightCaption) ? (
        <div className="relative z-10 mx-auto mt-3 flex w-[88%] items-center justify-between gap-4 font-sans text-[11px] font-medium uppercase tracking-[1.4px]">
          <span className="text-forest/65">{leftCaption}</span>
          <span className="text-amber">{rightCaption}</span>
        </div>
      ) : null}
    </div>
  );
}