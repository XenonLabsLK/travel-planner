import Link from "next/link";
import { SanityImageFrame } from "@/components/tours/SanityImageFrame";
import { resolveBlogImage } from "@/lib/blog-images";
import type { BlogPostCard } from "@/sanity/queries/blog";

const sans = "font-[family-name:var(--font-dm-sans)]";
const meta = `${sans} text-[11px] font-semibold tracking-[0.16em] uppercase`;

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
}

export function BlogLeadStory({ post }: { post: BlogPostCard }) {
  const blogImage = resolveBlogImage({
    heroImage: post.heroImage,
    relatedDestinationImage: post.relatedDestination?.image,
  });
  const destination = post.relatedDestination?.title;

  return (
    <article className="min-w-0">
      <Link
        href={`/blog/${post.slug}`}
        className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-[#E9E5DD]">
          <SanityImageFrame
            image={blogImage}
            width={1400}
            height={788}
            sizes="(max-width: 1023px) 100vw, 66vw"
            priority
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        <div className="mt-4 grid gap-5 border-t border-forest/15 pt-4 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${meta} text-forest/55`}>
              <span className="text-[#9a5b00]">{destination || "Field notes"}</span>
              {post.publishedAt ? (
                <>
                  <span aria-hidden="true" className="text-forest/25">/</span>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </>
              ) : null}
            </div>

            <h2 className="mt-2.5 max-w-[760px] font-serif text-[clamp(1.7rem,3vw,2.1rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-forest transition-colors duration-200 group-hover:text-forest/82">
              {post.title}
            </h2>
          </div>

          <div className="flex min-w-0 flex-col justify-between border-t border-border/70 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-border/70 lg:pl-8 lg:pt-0">
            <p className={`max-w-[46ch] ${sans} text-[14.5px] leading-[1.8] text-forest/70`}>
              {post.excerpt}
            </p>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-border/70 pt-4">
              <p className={`${sans} text-[13px] text-forest/70`}>
                <span className="text-forest/45">By </span>
                <span className="font-medium text-forest/80">{post.authorName || "Praneeth"}</span>
              </p>
              <span className={`inline-flex items-center gap-2 ${sans} text-[13px] font-semibold text-forest transition-transform duration-200 group-hover:translate-x-1`}>
                <span>Read story</span>
                <span aria-hidden="true" className="text-[#E8832A]">→</span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
