import Link from "next/link";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { resolveBlogImage } from "@/lib/blog-images";
import type { BlogPostCard } from "@/sanity/queries/blog";

const sans = "font-[family-name:var(--font-dm-sans)]";

/** Featured (latest) and compact postcard variants share one layout. */
const variants = {
  featured: {
    stub: "p-5 sm:p-6 md:w-[300px] lg:w-[280px]",
    stubTitle: "text-[28px]",
    location: "text-[22px]",
    imageBox: "aspect-[16/10]",
    imageWidth: 720,
    imageHeight: 450,
    imageSizes: "(max-width: 767px) 100vw, 300px",
    curatedBy: "text-[20px]",
    letter: "p-6 sm:p-8 md:p-9",
    heading: "text-[clamp(1.9rem,3.4vw,2.35rem)]",
    excerpt: "text-[15px]",
    ctaRow: "mt-7",
    pill: "px-4 py-2 text-[12px]",
  },
  compact: {
    stub: "p-4 sm:p-5 md:w-[200px] lg:w-[175px] xl:w-[190px]",
    stubTitle: "text-[20px]",
    location: "text-[18px]",
    imageBox: "aspect-[4/3]",
    imageWidth: 480,
    imageHeight: 360,
    imageSizes:
      "(max-width: 767px) 100vw, (max-width: 1023px) 200px, (max-width: 1279px) 175px, 190px",
    curatedBy: "text-[17px]",
    letter: "p-4 sm:p-5 xl:p-6",
    heading: "text-[clamp(1.2rem,1.7vw,1.45rem)]",
    excerpt: "text-[12.5px]",
    ctaRow: "mt-auto pt-5",
    pill: "px-3.5 py-1.5 text-[11px]",
  },
} as const;

function Postmark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 72"
      fill="none"
      className="pointer-events-none absolute top-4 right-4 hidden h-[50px] w-[82px] text-forest/25 sm:block"
    >
      <circle cx="86" cy="36" r="24" stroke="currentColor" strokeWidth="1.25" strokeDasharray="3 3" />
      <circle cx="86" cy="36" r="18" stroke="currentColor" strokeWidth="1" />
      <text
        x="86"
        y="33"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6"
        letterSpacing="1"
        fontFamily="var(--font-dm-sans), sans-serif"
      >
        SRI LANKA
      </text>
      <text
        x="86"
        y="42"
        textAnchor="middle"
        fill="currentColor"
        fontSize="5"
        letterSpacing="1.2"
        fontFamily="var(--font-dm-sans), sans-serif"
      >
        FROM THE ROAD
      </text>
      <path
        d="M6 26c7-4 14 4 21 0s14 4 21 0M6 36c7-4 14 4 21 0s14 4 21 0M6 46c7-4 14 4 21 0s14 4 21 0"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BlogPostcard({
  post,
  featured = false,
  tilt = "none",
}: {
  post: BlogPostCard;
  featured?: boolean;
  tilt?: "left" | "right" | "none";
}) {
  const styles = featured ? variants.featured : variants.compact;
  const image = resolveBlogImage({
    heroImage: post.heroImage,
    relatedDestinationImage: post.relatedDestination?.image,
  });
  const location = post.relatedDestination?.title
    ? `${post.relatedDestination.title}, Sri Lanka`
    : "Sri Lanka";
  const href = `/blog/${post.slug}`;
  const tiltClass =
    tilt === "left"
      ? "md:-rotate-[0.7deg]"
      : tilt === "right"
        ? "md:rotate-[0.7deg]"
        : "";

  return (
    <article
      className={`group relative mx-auto w-full overflow-hidden rounded-[4px] border border-border/50 bg-[#FFFDF8] shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] ${tiltClass}`}
    >
      <div className="flex flex-col md:flex-row">
        {/* Postcard stub */}
        <div
          className={`shrink-0 border-b border-dashed border-border/80 md:border-r md:border-b-0 ${styles.stub}`}
        >
          <h2 className={`font-serif leading-none font-semibold text-forest ${styles.stubTitle}`}>
            Post Card
          </h2>
          <p className={`mt-1.5 font-handwriting leading-tight text-forest/70 ${styles.location}`}>
            {location}
          </p>

          <div
            className={`relative mt-4 overflow-hidden rounded-[2px] border border-border/70 bg-[#E9E5DD] ${styles.imageBox}`}
          >
            <SanityImageFrame
              image={image}
              width={styles.imageWidth}
              height={styles.imageHeight}
              sizes={styles.imageSizes}
              className="absolute inset-0"
            />
          </div>

          <div className="mt-4">
            <p className={`${sans} text-[9px] font-semibold tracking-[0.2em] text-forest/45 uppercase`}>
              Curated by
            </p>
            <p className={`mt-0.5 font-handwriting leading-tight text-forest/80 ${styles.curatedBy}`}>
              Travel with Praneeth
            </p>
          </div>
        </div>

        {/* Letter side */}
        <div className={`relative flex min-w-0 flex-1 flex-col ${styles.letter}`}>
          <Postmark />

          <div
            className={`relative flex flex-wrap items-center gap-x-2.5 gap-y-1 pr-0 sm:pr-24 ${sans} text-[10px] font-semibold tracking-[0.16em] text-forest/50 uppercase`}
          >
            <span className="text-[#9a5b00]">{location}</span>
            <span aria-hidden="true" className="text-forest/25">·</span>
            <span>From the road</span>
          </div>

          <h3
            className={`relative mt-2.5 max-w-[24ch] font-serif leading-[1.08] font-semibold tracking-[-0.02em] text-forest ${styles.heading}`}
          >
            <Link
              href={href}
              className="transition-colors duration-200 hover:text-forest/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {post.title}
            </Link>
          </h3>

          <p
            className={`relative mt-3 max-w-[48ch] ${sans} leading-[1.7] break-words text-forest/65 ${styles.excerpt}`}
          >
            {post.excerpt}
          </p>

          <div className={`relative flex ${styles.ctaRow}`}>
            <Link
              href={href}
              className={`inline-flex items-center gap-2 rounded-full bg-forest font-[family-name:var(--font-dm-sans)] font-semibold text-background transition-[transform,background-color] duration-200 hover:translate-x-0.5 hover:bg-forest/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest motion-reduce:hover:translate-x-0 ${styles.pill}`}
            >
              Read More
              <span aria-hidden="true" className="text-amber">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
