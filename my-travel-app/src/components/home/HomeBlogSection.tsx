import { BlogCard } from "@/components/blog/BlogCard";
import type { BlogPostCard } from "@/sanity/queries/blog";

export function HomeBlogSection({ posts }: { posts: BlogPostCard[] }) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="home-blog-heading"
      className="w-full bg-background pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-[1140px] px-6">
        <header className="mb-8 max-w-[760px] sm:mb-10">
          <h2
            id="home-blog-heading"
            className="font-serif text-[38px] font-normal leading-[1.14] tracking-tight text-forest sm:text-[50px]"
          >
            Tales from the Travel Diary.
          </h2>
          <p className="mt-5 max-w-[720px] font-sans text-[18px] leading-[1.6] text-text/80 sm:text-[20px]">
            Discover local insights, travel tips, and inspiring stories to help
            you experience the best of Sri Lanka.
          </p>
        </header>

        <ul className="grid list-none gap-6 p-0 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <li key={post._id} className="min-w-0 sm:h-full">
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
