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

export function BlogCard({ post }: { post: BlogPostCard }) {
  const blogImage = resolveBlogImage({
    heroImage: post.heroImage,
    relatedDestinationImage: post.relatedDestination?.image,
  });

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#E6E3DC] bg-white shadow-[0_1px_2px_rgba(35,49,40,0.06)]">
      <div className="relative aspect-[1.62] shrink-0 overflow-hidden">
        <SanityImageFrame
          image={blogImage}
          width={900}
          height={556}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {post.publishedAt ? (
          <span className="absolute bottom-4 left-4 rounded-full bg-forest/90 px-4 py-2 font-[family-name:var(--font-dm-sans)] text-xs font-medium text-background">
            {formatDate(post.publishedAt)}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="line-clamp-2 min-h-[2.44em] font-serif text-[23px] leading-[1.22] font-semibold text-forest">
          {post.title}
        </h3>
        <p
          className={`mt-[5px] line-clamp-3 min-h-[72px] ${sans} text-sm leading-6 text-forest/70`}
        >
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-[#EAE7E1] pt-5">
          <p
            className={`flex min-h-[2.875rem] min-w-0 flex-col justify-center ${sans} text-[13px] leading-6 font-medium text-forest/80`}
          >
            {post.authorName || "Praneeth"}
          </p>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-amber px-6 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest transition-colors hover:bg-amber/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Read the story
          </Link>
        </div>
      </div>
    </article>
  );
}
