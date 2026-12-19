import type { Metadata } from "next";
import Link from "next/link";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogDispatchItem } from "@/components/blog/BlogDispatchItem";
import { BlogLeadStory } from "@/components/blog/BlogLeadStory";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Reveal, RevealBlur, StaggerGroup, StaggerItem } from "@/components/motion/primitives";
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
  const [leadPost, ...restPosts] = posts;
  const dispatchPosts = restPosts.slice(0, 2);
  const gridPosts = restPosts.slice(2);

  return (
    <>
      <Header />
      <main className="min-w-0 w-full overflow-x-clip bg-background text-forest">
        <SectionStack className="pb-[var(--section-gap)]">
          <section className="mx-auto w-full max-w-[1240px] px-5 pt-28 sm:px-8 sm:pt-36 lg:px-10 xl:px-0">
            <div className="border-y border-forest/20 py-6 sm:py-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
                <div className="lg:col-span-8">
                  <Reveal>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.18em] text-forest/55 uppercase">
                      <span className="text-[#9a5b00]">FROM THE ROAD</span>
                      <span aria-hidden="true" className="hidden h-px w-8 bg-forest/20 sm:block" />
                      <span>Travel notes from Sri Lanka</span>
                    </div>
                  </Reveal>

                  <RevealBlur delay={0.05}>
                    <h1 className="mt-5 max-w-[920px] font-serif text-[clamp(2.6rem,8.5vw,5rem)] leading-[0.94] font-semibold tracking-[-0.035em] text-forest">
                      Stories &amp; travel guides
                    </h1>
                  </RevealBlur>
                </div>

                <Reveal delay={0.12} className="lg:col-span-4">
                  <div className="border-t border-border/70 pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                    <p className="font-[family-name:var(--font-dm-sans)] text-[15px] leading-[1.85] text-forest/72 sm:text-base">
                      Notes from the driver’s seat — the places, histories and small
                      moments that make a private Sri Lanka trip unforgettable.
                    </p>
                    {posts.length > 0 ? (
                      <p className="mt-5 font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.16em] text-forest/45 uppercase">
                        {posts.length} {posts.length === 1 ? "story" : "stories"} published
                      </p>
                    ) : null}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          <section
            aria-label="Blog posts"
            className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10 xl:px-0"
          >
            {leadPost ? (
              <div className="space-y-10 sm:space-y-12">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
                  <Reveal className={dispatchPosts.length > 0 ? "lg:col-span-8" : "lg:col-span-12"}>
                    <BlogLeadStory post={leadPost} />
                  </Reveal>

                  {dispatchPosts.length > 0 ? (
                    <Reveal delay={0.08} className="lg:col-span-4">
                      <aside className="border-t border-forest/20 pt-5 lg:border-t-0 lg:border-l lg:border-border/70 lg:pl-8 lg:pt-0">
                        <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-4">
                          <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                            Latest dispatches
                          </p>
                          <span className="font-[family-name:var(--font-dm-sans)] text-[11px] tracking-[0.08em] text-forest/40 uppercase">
                            Field notes
                          </span>
                        </div>

                        <div className="divide-y divide-border/70">
                          {dispatchPosts.map((post) => (
                            <BlogDispatchItem key={post._id} post={post} />
                          ))}
                        </div>
                      </aside>
                    </Reveal>
                  ) : null}
                </div>

                {gridPosts.length > 0 ? (
                  <div className="pt-2 sm:pt-4">
                    <Reveal>
                      <div className="flex flex-wrap items-end justify-between gap-6 border-y border-forest/15 py-5">
                        <div>
                          <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                            More stories
                          </p>
                          <h2 className="mt-2 font-serif text-[30px] leading-[1.08] font-semibold tracking-[-0.02em] text-forest sm:text-[38px]">
                            From the archive
                          </h2>
                        </div>
                        <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.14em] text-forest/40 uppercase">
                          The road continues
                        </p>
                      </div>
                    </Reveal>

                    <StaggerGroup className="mt-8 grid gap-x-7 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
                      {gridPosts.map((post, index) => (
                        <StaggerItem key={post._id} className="min-w-0 h-full">
                          <BlogCard post={post} index={index + dispatchPosts.length + 1} />
                        </StaggerItem>
                      ))}
                    </StaggerGroup>
                  </div>
                ) : null}
              </div>
            ) : (
              <Reveal>
                <div className="rounded-[2px] border border-forest/15 bg-white/45 px-6 py-10 sm:px-10 sm:py-12">
                  <p className="font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase">
                    From the road
                  </p>
                  <h2 className="mt-4 font-serif text-[34px] leading-[1.08] font-semibold tracking-[-0.02em] text-forest sm:text-[44px]">
                    New stories are on the way.
                  </h2>
                  <p className="mt-4 max-w-[560px] font-[family-name:var(--font-dm-sans)] text-[15px] leading-[1.85] text-forest/70 sm:text-base">
                    In the meantime, you can explore Sri Lanka destinations or
                    start planning a private trip with Praneeth.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/destinations"
                      className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-white transition-colors hover:bg-forest/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      Explore destinations
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-full border border-border/80 bg-transparent px-6 py-3 font-[family-name:var(--font-dm-sans)] text-sm font-semibold text-forest transition-colors hover:border-forest/30 hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      Plan a trip
                    </Link>
                  </div>
                </div>
              </Reveal>
            )}
          </section>

          <LotusPageBreaker bare className="pt-2 pb-2 sm:pt-4" />
        </SectionStack>
      </main>
      <Footer />
    </>
  );
}
