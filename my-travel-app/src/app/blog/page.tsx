import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/BlogCard";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { SectionStack } from "@/components/tours/SectionStack";
import { SITE_NAME, SITE_URL } from "@/lib/tour-utils";
import { getBlogPosts } from "@/sanity/queries/blog";

export const metadata: Metadata = {
  title: "Blog & Travel Stories | Travel with Praneeth",
  description:
    "Stories and practical guides from a Sigiriya-based local driver: Galle Fort, Yala safaris, scenic trains and planning a private Sri Lanka trip at your pace.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Blog & Travel Stories | Travel with Praneeth",
    description:
      "Stories and practical guides from a Sigiriya-based local driver across Sri Lanka.",
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default async function BlogPage() {
  const posts = await getBlogPosts().catch(() => []);

  return (
    <>
      <Header />
      <main className="min-w-0 w-full bg-background text-forest">
        <SectionStack className="pb-[var(--section-gap)]">
          <section className="mx-auto w-full max-w-[1240px] px-5 pt-28 text-center sm:px-8 sm:pt-40 lg:px-0">
            <p className="font-[family-name:var(--font-dm-sans)] text-sm font-semibold tracking-[0.12em] text-amber">
              FROM THE ROAD
            </p>
            <h1 className="mx-auto mt-4 max-w-3xl font-serif text-[clamp(2rem,8.5vw,2.625rem)] leading-[1.04] font-semibold sm:text-6xl lg:text-[68px]">
              Stories &amp; travel guides
            </h1>
            <p className="mx-auto mt-7 max-w-[760px] font-[family-name:var(--font-dm-sans)] text-base leading-[1.55] text-forest/70 sm:text-lg">
              Notes from the driver’s seat — the places, histories and small
              moments that make a private Sri Lanka trip unforgettable.
            </p>
          </section>

          <LotusPageBreaker bare className="pt-10 pb-2 sm:pt-14" />

          <section
            aria-label="Blog posts"
            className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-0"
          >
            {posts.length > 0 ? (
              <ul className="grid list-none gap-6 p-0 md:grid-cols-2 xl:grid-cols-3">
                {posts.map((post) => (
                  <li key={post._id} className="min-w-0 sm:h-full">
                    <BlogCard post={post} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-sans text-base text-forest/70">
                New stories are on the way. Add and publish posts in Sanity to
                show them here.
              </p>
            )}
          </section>
        </SectionStack>
      </main>
      <Footer />
    </>
  );
}
