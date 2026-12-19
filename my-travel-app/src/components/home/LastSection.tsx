import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PlanJourneyImagesData } from "../../sanity/queries/homePage";
import {
  Magnetic,
  Reveal,
  ScrollScale,
} from "@/components/motion/primitives";
import { Container } from "@/components/ui/Container";

function getFaqLinkHref(href: unknown): string | null {
  if (typeof href !== "string" || !href || href !== href.trim()) return null;

  if (href.startsWith("/") && !href.startsWith("//") && !href.includes("\\")) {
    return href;
  }

  try {
    const protocol = new URL(href).protocol;
    return ["http:", "https:", "mailto:", "tel:"].includes(protocol) ? href : null;
  } catch {
    return null;
  }
}

const faqAnswerComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-sans text-base leading-7 text-forest/75 sm:text-lg">{children}</p>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = getFaqLinkHref(value?.href);
      if (!href) return <>{children}</>;

      const className =
        "font-medium text-forest underline decoration-amber decoration-2 underline-offset-2 hover:text-[#9a5b00]";
      if (href.startsWith("/")) {
        return (
          <Link href={href} className={className}>
            {children}
          </Link>
        );
      }

      const isExternal = /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          className={className}
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
};

interface PlanJourneySectionProps {
  data?: PlanJourneyImagesData | null;
  ctaHref?: string;
  className?: string;
}

export function PlanJourneySection({
  data,
  ctaHref = "/contact",
  className = "",
}: PlanJourneySectionProps) {
  const bannerSrc =
    data?.bannerImageUrl || "/images/Homepage/Hero/sigiriya.webp";
  const bannerAlt =
    data?.bannerImageAlt ||
    "Sigiriya lion rock rising above lush forest and misty Sri Lankan hills";

  return (
    <section
      id="plan"
      aria-labelledby="plan-journey-heading"
      className={`cv-auto w-full bg-background pt-16 pb-16 sm:pt-20 sm:pb-24 ${className}`}
    >
      {/* Wide Scenic CTA Panel (from Sanity) */}
      <div className="group relative h-[420px] w-full overflow-hidden sm:h-[400px] lg:h-[420px]">
        <ScrollScale className="absolute inset-0" from={1.12}>
          <Image
            src={bannerSrc}
            alt={bannerAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </ScrollScale>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/45"
        />

        <div className="absolute inset-0 flex items-center justify-center px-6 py-10 text-center sm:px-10 lg:px-16">
          <div className="flex w-full max-w-[1120px] flex-col items-center">
            <Reveal>
              <h2
                id="plan-journey-heading"
                className="font-serif text-[30px] font-normal leading-[1.12] tracking-tight text-white sm:text-[42px] lg:text-[48px]"
              >
                2,500 Years of History, Endless Mountain Trails, and Untamed
                Wildlife Are Waiting for You...
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[760px] font-sans text-[14px] leading-[1.55] text-white/85 sm:mt-6 sm:text-[16px]">
                Tell me what you’d love to see and how many days you have,
                and we’ll shape an unhurried route together across the island.
              </p>
            </Reveal>

            <Magnetic
              className="mt-7 block w-full sm:inline-block sm:w-auto"
              strength={6}
            >
              <Link
                href={ctaHref}
                className="inline-flex w-full min-w-[235px] items-center justify-center rounded-full border border-white/55 bg-[#EBC69B] px-9 py-3 font-sans text-[14px] font-normal text-forest transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E2B786] hover:shadow-[var(--shadow-card)] active:translate-y-0 sm:w-auto"
              >
                Plan my Journey
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

      {data?.faqs && data.faqs.length > 0 ? (
        <section
          aria-labelledby="home-faq-heading"
          className="mt-12 bg-[#f0ebdf] py-12 sm:mt-16 sm:py-16"
        >
          <Container>
            <div className="mx-auto w-full max-w-[900px]">
              <h2
                id="home-faq-heading"
                className="font-serif text-[38px] font-normal leading-[1.15] tracking-tight text-forest sm:text-[50px]"
              >
                Frequently Asked Questions
              </h2>

              <div className="section-content-gap divide-y divide-border border-y border-border">
                {data.faqs.map(({ _key, question, answer }) => (
                  <details key={_key} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg font-semibold text-forest marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:text-xl [&::-webkit-details-marker]:hidden">
                      <span>{question}</span>
                      <span
                        aria-hidden="true"
                        className="grid size-7 shrink-0 place-items-center rounded-full border border-forest bg-transparent text-lg font-normal text-forest transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <div className="mt-3 max-w-3xl pr-10 font-sans text-base leading-7 text-forest/75 sm:text-lg">
                      <PortableText
                        value={answer}
                        components={faqAnswerComponents}
                      />
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </section>
      ) : null}
    </section>
  );
}
