import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogBody } from "@/components/blog/BlogBody";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { SanityHeroImage } from "@/components/tours/SanityHeroImage";
import { resolveBlogImage } from "@/lib/blog-images";
import { SITE_NAME, SITE_URL } from "@/lib/tour-utils";
import { getBlogPostBySlug, getBlogPostSlugs } from "@/sanity/queries/blog";

// Route segment config must be a static literal (Next.js cannot statically
// analyze an imported constant). Keep this in sync with REVALIDATE.destination
// in src/config/content-freshness.ts (currently 1800s = 30 min).
export const revalidate = 1800;

type PageProps = { params: Promise<{ slug: string }> };
const sans = "font-[family-name:var(--font-dm-sans)]";
const FALLBACK_IMAGE = "/images/Homepage/Hero/sigiriya.webp";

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

export async function generateStaticParams() {
  const slugs = await getBlogPostSlugs().catch(() => [] as string[]);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug).catch(() => null);

  if (!post) {
    return { title: "Story not found | Travel with Praneeth", robots: { index: false } };
  }

  const title = post.seo?.title ?? `${post.title} | ${SITE_NAME}`;
  const description = post.seo?.description ?? post.excerpt;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const resolvedImage = resolveBlogImage({
    heroImage: post.heroImage,
    relatedDestinationImage: post.relatedDestination?.image,
  });
  const image = resolvedImage?.assetData?.url ?? FALLBACK_IMAGE;
  const imageAlt = resolvedImage?.alt ?? post.title;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: SITE_NAME,
      publishedTime: post.publishedAt,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug).catch(() => null);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const heroImage = resolveBlogImage({
    heroImage: post.heroImage,
    relatedDestinationImage: post.relatedDestination?.image,
  });
  const heroImageUrl = heroImage?.assetData?.url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        url,
        datePublished: post.publishedAt,
        author: { "@type": "Person", name: post.authorName || "Praneeth" },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        ...(heroImageUrl ? { image: heroImageUrl } : {}),
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main className="min-w-0 w-full bg-background text-forest">
        {heroImage ? (
          <section aria-labelledby="blog-post-heading">
            <div className="relative h-[380px] w-full overflow-hidden bg-forest sm:h-[460px] lg:h-[75vh]">
              <SanityHeroImage
                image={heroImage}
                priority
                coverMobile
                desktopWidth={2400}
                desktopHeight={1024}
                className="absolute inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0">
                <div className="mx-auto max-w-[900px] px-5 pb-8 sm:px-8 sm:pb-12">
                  <p className={`${sans} text-xs font-semibold tracking-[0.14em] text-amber uppercase`}>
                    From the road · {formatDate(post.publishedAt)}
                  </p>
                  <h1
                    id="blog-post-heading"
                    className="mt-3 max-w-3xl font-[family-name:var(--font-cinzel-decorative)] text-3xl leading-[1.15] font-bold text-background sm:text-5xl"
                  >
                    {post.title}
                  </h1>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-forest pt-36 pb-14 text-center sm:pt-44 sm:pb-20">
            <div className="mx-auto max-w-[900px] px-5 sm:px-8">
              <p className={`${sans} text-xs font-semibold tracking-[0.14em] text-amber uppercase`}>
                From the road · {formatDate(post.publishedAt)}
              </p>
              <h1
                id="blog-post-heading"
                className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-[1.12] font-semibold text-background sm:text-6xl"
              >
                {post.title}
              </h1>
              <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-7 text-background/80 sm:text-lg">
                {post.excerpt}
              </p>
            </div>
          </section>
        )}

        <article className="mx-auto w-full max-w-[820px] px-5 pt-4 pb-6 sm:px-8">
          <BlogBody body={post.body ?? []} />
        </article>

        <LotusPageBreaker bare className="pt-6" />

        <section aria-label="Continue exploring" className="mx-auto mt-[50px] w-full max-w-[820px] px-5 pb-20 sm:px-8">
          <p className={`${sans} text-xs font-semibold tracking-[0.13em] text-[#9a5b00] uppercase`}>
            Keep exploring
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.relatedDestination ? (
              <Link
                href={`/destinations/${post.relatedDestination.slug}`}
                className={`${sans} inline-flex min-h-10 items-center rounded-full border border-forest/20 bg-white px-4 text-sm font-medium text-forest transition-colors hover:border-amber hover:bg-amber/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
              >
                {post.relatedDestination.title} destination guide
              </Link>
            ) : null}
            {post.relatedTour ? (
              <Link
                href={`/tours/${post.relatedTour.slug}`}
                className={`${sans} inline-flex min-h-10 items-center rounded-full bg-amber px-5 text-sm font-semibold text-forest transition-colors hover:bg-[#e8951a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
              >
                {post.relatedTour.title}
              </Link>
            ) : null}
            <Link
              href="/blog"
              className={`${sans} inline-flex min-h-10 items-center rounded-full border border-forest/20 bg-white px-4 text-sm font-medium text-forest transition-colors hover:border-amber hover:bg-amber/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest`}
            >
              All stories
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
