import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogPostcard } from "@/components/blog/BlogPostcard";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Reveal, RevealBlur } from "@/components/motion/primitives";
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

const sans = "font-[family-name:var(--font-dm-sans)]";

export default async function BlogPage() {
  const posts = await getBlogPosts().catch(() => []);
  const [featuredPost, ...morePosts] = posts;

  return (
    <>
      <Header />
      <main className="min-w-0 w-full overflow-x-clip bg-background text-forest">
        {/* Masthead */}
        <section className="mx-auto w-full max-w-[1240px] px-5 pt-28 text-center sm:px-8 sm:pt-32">
          <Reveal>
            <div aria-hidden="true" className="flex justify-center">
              <Image
                src="/images/Blog/traveller-decor.webp"
                alt=""
                width={850}
                height={333}
                className="h-auto w-[250px] opacity-70 sm:w-[330px]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <p className={`mt-5 ${sans} text-[10.5px] font-semibold tracking-[0.22em] text-[#9a5b00] uppercase`}>
              From the road
            </p>
          </Reveal>

          <RevealBlur delay={0.08}>
            <h1 className="mx-auto mt-3 max-w-[900px] font-serif text-[clamp(2.5rem,7.5vw,4.25rem)] leading-[1] font-semibold tracking-[-0.03em] text-forest">
              Stories &amp; travel guides
            </h1>
          </RevealBlur>

          <Reveal delay={0.14}>
            <p className="mx-auto mt-5 max-w-[520px] font-sans text-[14px] leading-[1.75] text-forest/65 sm:text-[15px]">
              Notes from the driver’s seat — the places, histories and small
              moments that make a private Sri Lanka trip unforgettable.
            </p>
          </Reveal>
        </section>

        {/* Postcards */}
        <section
          aria-label="Blog posts"
          className="mx-auto mt-12 w-full max-w-[1240px] px-5 sm:mt-16 sm:px-8"
        >
          {featuredPost ? (
            <>
              <Reveal>
                <div className="mx-auto w-full max-w-[920px]">
                  <BlogPostcard post={featuredPost} featured />
                </div>
              </Reveal>

              {morePosts.length > 0 ? (
                <div className="mx-auto mt-10 grid w-full max-w-[900px] grid-cols-1 gap-8 md:mt-12 md:grid-cols-2 md:gap-x-8 md:gap-y-10">
                  {morePosts.map((post, index) => (
                    <Reveal
                      key={post._id}
                      delay={(index % 2) * 0.05}
                      className={index % 2 === 1 ? "md:mt-12" : ""}
                    >
                      <BlogPostcard
                        post={post}
                        tilt={index % 2 === 0 ? "left" : "right"}
                      />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </>
          ) : (
            <Reveal>
              <div className="mx-auto max-w-[920px] rounded-[4px] border border-border/70 bg-[#FFFDF8] px-6 py-10 sm:px-10 sm:py-12">
                <p className={`${sans} text-[11px] font-semibold tracking-[0.18em] text-[#9a5b00] uppercase`}>
                  From the road
                </p>
                <h2 className="mt-4 font-serif text-[34px] leading-[1.08] font-semibold tracking-[-0.02em] text-forest sm:text-[44px]">
                  New stories are on the way.
                </h2>
                <p className={`mt-4 max-w-[560px] ${sans} text-[15px] leading-[1.85] text-forest/70 sm:text-base`}>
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

        {/* Colophon */}
        <div className="mx-auto mt-16 w-full max-w-[1240px] px-5 pb-16 sm:mt-20 sm:px-8">
          <div className="mx-auto flex w-full max-w-[920px] flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/Blog/writing-trace.svg"
              alt=""
              aria-hidden="true"
              width={338}
              height={286}
              loading="lazy"
              className="h-auto w-[120px] opacity-80 sm:w-[140px]"
            />
            <p className={`mt-1 text-center ${sans} text-[12px] text-forest/50`}>
              Curated from the road ·{" "}
              <span className="font-handwriting text-[17px] text-forest/70">
                Travel with Praneeth
              </span>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
