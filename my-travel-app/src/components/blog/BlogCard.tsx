import Link from "next/link";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { resolveBlogImage } from "@/lib/blog-images";
import type { BlogPostCard } from "@/sanity/queries/blog";

const sans = "font-[family-name:var(--font-dm-sans)]";

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

export function BlogCard({
  post,
  index,
}: {
  post: BlogPostCard;
  index?: number;
}) {
  const blogImage = resolveBlogImage({
    heroImage: post.heroImage,
    relatedDestinationImage: post.relatedDestination?.image,
  });
  const destination = post.relatedDestination?.title;
  const number =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <article className="h-full min-w-0 border-t border-forest/15 pt-5">
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full min-w-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      >
        <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${sans} text-[10px] font-semibold tracking-[0.16em] uppercase text-forest/50`}>
          {number ? (
            <>
              <span className="text-forest/35">{number}</span>
              <span aria-hidden="true" className="text-forest/20">/</span>
            </>
          ) : null}
          {destination ? <span className="text-[#9a5b00]">{destination}</span> : <span>Field notes</span>}
        </div>

        <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-[2px] bg-[#E9E5DD]">
          <SanityImageFrame
            image={blogImage}
            width={900}
            height={675}
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="mt-4 flex min-h-0 flex-1 flex-col">
          {post.publishedAt ? (
            <time
              dateTime={post.publishedAt}
              className={`${sans} text-[11px] font-medium tracking-[0.06em] text-forest/48 uppercase`}
            >
              {formatDate(post.publishedAt)}
            </time>
          ) : null}

          <h3 className="mt-2 font-serif text-[24px] leading-[1.14] font-semibold tracking-[-0.015em] text-forest transition-colors duration-200 group-hover:text-forest/82 sm:text-[26px]">
            {post.title}
          </h3>

          <p className={`mt-3 line-clamp-3 ${sans} text-[14px] leading-[1.75] text-forest/68`}>
            {post.excerpt}
          </p>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-border/60 pt-3">
            <p className={`${sans} text-[12px] font-medium text-forest/62`}>
              By {post.authorName || "Praneeth"}
            </p>
            <span className={`inline-flex items-center gap-2 ${sans} text-[12px] font-semibold text-forest/78 transition-transform duration-200 group-hover:translate-x-1`}>
              <span>Read story</span>
              <span aria-hidden="true" className="text-[#E8832A]">→</span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
