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

export function BlogDispatchItem({ post }: { post: BlogPostCard }) {
  const blogImage = resolveBlogImage({
    heroImage: post.heroImage,
    relatedDestinationImage: post.relatedDestination?.image,
  });
  const destination = post.relatedDestination?.title;

  return (
    <article className="min-w-0">
      <Link
        href={`/blog/${post.slug}`}
        className="group grid min-w-0 grid-cols-[100px_minmax(0,1fr)] gap-4 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[128px_minmax(0,1fr)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-[#E9E5DD]">
          <SanityImageFrame
            image={blogImage}
            width={384}
            height={480}
            sizes="128px"
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="min-w-0 self-center">
          <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${sans} text-[10px] font-semibold tracking-[0.14em] uppercase text-forest/50`}>
            {destination ? <span className="text-[#9a5b00]">{destination}</span> : null}
            {destination && post.publishedAt ? (
              <span aria-hidden="true" className="text-forest/25">/</span>
            ) : null}
            {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : null}
          </div>

          <h3 className="mt-2 font-serif text-[20px] leading-[1.18] font-semibold tracking-[-0.01em] text-forest transition-colors duration-200 group-hover:text-forest/82 sm:text-[22px]">
            {post.title}
          </h3>

          <p className={`mt-2 line-clamp-3 ${sans} text-[13px] leading-[1.7] text-forest/65`}>
            {post.excerpt}
          </p>

          <p className={`mt-2.5 flex items-center justify-between gap-3 ${sans} text-[12px] font-medium text-forest/55`}>
            <span>By {post.authorName || "Praneeth"}</span>
            <span
              aria-hidden="true"
              className="text-[#E8832A] transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </p>
        </div>
      </Link>
    </article>
  );
}
