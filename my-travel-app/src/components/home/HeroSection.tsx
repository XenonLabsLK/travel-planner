import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { heroData } from "@/data/home";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden pt-20 pb-16 sm:pb-24 lg:pb-28">
      {/* Background Image */}
      <Image
        src={heroData.image.src}
        alt={heroData.image.alt}
        fill
        priority
        unoptimized
        quality={90}
        sizes="100vw"
        className="object-cover object-[center_24%]"
      />

      {/* Soft Atmospheric Gradient for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
      />

      {/* Hero Content Positioned Slightly Lower */}
      <Container className="relative z-10">
        <div className="max-w-4xl text-white">
          <h1 className="font-[family-name:var(--font-cinzel-decorative)] text-4xl font-[600] leading-[1.12] tracking-[1px] sm:text-5xl lg:text-[56px]">
            <span className="block">{heroData.headlineLine1}</span>
            <span className="block">{heroData.headlineLine2}</span>
          </h1>

          <p className="mt-4 max-w-2xl font-sans  text-sm font-light leading-relaxed tracking-[1px] text-white/75 sm:text-lg">
            {heroData.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href={heroData.primaryCta.href}
              className="inline-flex items-center gap-2.5 rounded-full bg-amber px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-amber/90 active:scale-[0.99]"
            >
              <span>{heroData.primaryCta.label}</span>
              <span aria-hidden="true" className="text-base leading-none">
                →
              </span>
            </Link>

            <Link
              href={heroData.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-forest/75 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-forest/90"
            >
              {heroData.secondaryCta.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}