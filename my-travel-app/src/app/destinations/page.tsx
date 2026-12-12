import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { ArchPhotoFrame } from "@/components/ui/ArchPhotoFrame";
import { Container } from "@/components/ui/Container";
import {
  destinationCategories,
  destinationFaqs,
  destinations,
  destinationsPageCopy,
} from "@/data/destinationsPage";

export const metadata: Metadata = {
  title: "Destinations | Praneeth Tours",
  description:
    "Discover Sri Lanka’s ancient kingdoms, misty highlands, wildlife reserves and quiet southern shores with Praneeth Tours.",
  openGraph: {
    title: "Destinations | Praneeth Tours",
    description:
      "Explore the places and landscapes that make Sri Lanka unforgettable.",
    type: "website",
  },
};

export default function DestinationsPage() {
  return (
    <>
      <Header />
      <main className="w-full overflow-hidden bg-background text-forest">
        <section
          aria-labelledby="destinations-hero-heading"
          className="mx-auto max-w-[1280px] px-5 pb-14 pt-32 sm:px-8 sm:pt-36 lg:px-0 lg:pb-20"
        >
          <p className="font-sans text-sm text-forest/60">
            <Link href="/" className="transition-colors hover:text-forest">
              Home
            </Link>
            <span className="px-2" aria-hidden="true">
              /
            </span>
            Destinations
          </p>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <div className="max-w-[680px]">
              <h1
                id="destinations-hero-heading"
                className="font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.035em]"
              >
                A Journey
                <span className="block">through thousand memories</span>
              </h1>
              <p className="mt-6 max-w-xl font-sans text-base leading-7 text-forest/70 sm:text-lg sm:leading-8">
                {destinationsPageCopy.introduction}
              </p>
              <Link
                href="#destinations"
                className="mt-8 inline-flex min-h-13 items-center justify-center rounded-full bg-[#e8951a] px-6 font-sans text-base font-medium text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                Find your next place <span className="ml-2" aria-hidden="true">↓</span>
              </Link>
              <p className="mt-6 font-handwriting text-2xl text-forest sm:text-3xl">
                {destinationsPageCopy.handwrittenNote}
              </p>
            </div>

            <div className="relative mx-auto h-[420px] w-full max-w-[510px] sm:h-[500px] lg:h-[530px]">
              <div className="absolute right-2 top-0 h-[88%] w-[76%] overflow-hidden rounded-t-[50%] rounded-b-2xl bg-border">
                <Image
                  src="/images/Destinations/destinations-hero.webp"
                  alt="Sigiriya Rock rising above the surrounding forest"
                  fill
                  priority
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 380px, 430px"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-3 left-0 z-10 h-[43%] w-[42%] overflow-hidden rounded-3xl border-[7px] border-background shadow-lg">
                <Image
                  src="/images/Destinations/ella-highlands.webp"
                  alt="A passenger train crossing a stone viaduct in the highlands"
                  fill
                  sizes="(max-width: 640px) 38vw, 200px"
                  className="object-cover"
                />
              </div>
              <p className="absolute bottom-0 right-0 font-sans text-[11px] font-medium tracking-[0.12em] text-forest/65">
                SIGIRIYA &amp; THE HILL COUNTRY
              </p>
            </div>
          </div>
        </section>

        <nav
          aria-label="Browse destinations by landscape"
        >
          <Container className="flex flex-col gap-4 border-y border-[#d9d8ca] py-7 sm:flex-row sm:flex-wrap sm:items-center lg:gap-0 lg:!px-0">
            <span className="font-sans text-xs font-medium tracking-[0.08em] text-forest/60 lg:w-[285px] lg:shrink-0">
              FOLLOW YOUR CURIOSITY
            </span>
            <div className="flex flex-wrap gap-3 sm:min-w-0 sm:flex-1 sm:justify-between lg:flex-nowrap lg:gap-4">
              {destinationCategories.map((category) => (
                <a
                  key={category.label}
                  href={category.href}
                  aria-current={category.active ? "location" : undefined}
                  className={`inline-flex min-h-11 items-center justify-center rounded-full border px-5 font-sans text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:flex-1 ${
                    category.active
                      ? "border-forest bg-forest text-background hover:bg-forest/90"
                      : "border-[#d9d8ca] text-forest hover:border-forest hover:bg-white/50"
                  }`}
                >
                  {category.label}
                </a>
              ))}
            </div>
          </Container>
        </nav>

        <section
          id="destinations"
          aria-labelledby="destination-list-heading"
          className="scroll-mt-28 py-16 sm:py-20 lg:py-24"
        >
          <Container>
            <div className="mb-10 max-w-2xl sm:mb-12">
              <h2
                id="destination-list-heading"
                className="font-serif text-3xl leading-tight font-normal sm:text-4xl lg:text-[44px]"
              >
                {destinationsPageCopy.sectionTitle}
              </h2>
              <p className="mt-4 max-w-xl font-sans text-base leading-7 text-forest/70 sm:text-lg">
                {destinationsPageCopy.sectionIntroduction}
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
              {destinations.map((destination) => (
                <article
                  key={destination.id}
                  id={destination.id}
                  aria-labelledby={`${destination.id}-heading`}
                  className="scroll-mt-28"
                >
                  <div className="relative h-[260px] overflow-hidden rounded-2xl sm:h-[300px] lg:h-[330px]">
                    <Image
                      src={destination.image}
                      alt={destination.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 624px"
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full bg-background/95 px-4 py-2 font-sans text-xs font-medium text-forest shadow-sm">
                      {destination.places}
                    </span>
                  </div>
                  <h3
                    id={`${destination.id}-heading`}
                    className="mt-6 font-serif text-2xl font-normal sm:text-[30px]"
                  >
                    {destination.name}
                  </h3>
                  <p className="mt-2 max-w-xl font-sans text-base leading-6 text-forest/70">
                    {destination.description}
                  </p>
                  <Link
                    href={destination.href}
                    className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-medium text-forest hover:text-forest/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                  >
                    Explore the place <span aria-hidden="true">↗</span>
                  </Link>
                  <div className="mt-5 h-px bg-[#d9d8ca]" aria-hidden="true" />
                </article>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/contact"
                className="inline-flex min-h-13 items-center justify-center rounded-full border border-forest px-7 font-sans text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                Plan a journey around your favourite places
                <span className="ml-2" aria-hidden="true">↓</span>
              </Link>
            </div>
          </Container>
        </section>

        <section
          aria-labelledby="local-host-heading"
          className="bg-forest py-14 text-background sm:py-16 lg:py-20"
        >
          <Container className="grid items-center gap-10 md:grid-cols-[minmax(230px,0.7fr)_1.3fr] lg:gap-20">
            <ArchPhotoFrame
              src="/images/Destinations/praneeth-local-host.webp"
              alt="Praneeth, your local host in Sri Lanka"
              leftCaption="Praneeth"
              rightCaption="LOCAL HOST"
              showTopAccent={false}
              className="max-w-[340px]"
            />
            <div>
              <p className="font-sans text-xs font-medium tracking-[0.12em] text-[#edba6e]">
                {destinationsPageCopy.localHostEyebrow}
              </p>
              <h2
                id="local-host-heading"
                className="mt-4 max-w-2xl font-serif text-3xl leading-tight font-normal sm:text-4xl"
              >
                {destinationsPageCopy.localHostTitle}
              </h2>
              <blockquote className="mt-7 max-w-3xl font-sans text-base leading-7 text-background/90 sm:text-lg sm:leading-8">
                “{destinationsPageCopy.localHostQuote}”
              </blockquote>
              <p className="mt-4 font-handwriting text-2xl text-background sm:text-3xl">
                — Praneeth, Sigiriya
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-medium text-[#edba6e] hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
              >
                Meet your local insider <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </Container>
        </section>

        <section aria-labelledby="faq-heading" className="bg-[#f0ebdf] py-16 sm:py-20">
          <Container className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <h2
                id="faq-heading"
                className="max-w-sm font-serif text-3xl leading-tight font-normal sm:text-4xl"
              >
                Good journeys start with a few questions.
              </h2>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 font-sans text-sm font-medium text-forest hover:text-forest/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              >
                Ask Praneeth <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="divide-y divide-[#d9d8ca]">
              {destinationFaqs.map((faq) => (
                <details key={faq.question} open className="group py-5 first:pt-0">
                  <summary className="cursor-pointer list-none pr-8 font-sans text-base font-medium text-forest marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between gap-5">
                      {faq.question}
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xl text-forest/60 transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl font-sans text-sm leading-6 text-forest/70 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        <section
          id="plan-your-journey"
          className="bg-[#f0ebdf] py-12 sm:py-14"
        >
          <Container className="flex flex-col items-center text-center">
            <p className="font-handwriting text-lg text-amber sm:text-xl">
              {destinationsPageCopy.planningEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight font-normal text-forest sm:text-4xl">
              {destinationsPageCopy.planningTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-[520px] font-sans text-sm leading-6 text-forest sm:text-base">
              {destinationsPageCopy.planningCopy}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e8951a] px-8 font-sans text-sm font-medium text-forest transition-colors hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Plan my trip <span className="ml-2" aria-hidden="true">↗</span>
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
