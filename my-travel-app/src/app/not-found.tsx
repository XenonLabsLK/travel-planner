import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] w-full bg-background pt-36 pb-24 text-forest">
        <Container className="max-w-[720px] text-center">
          <p className="font-handwriting text-2xl text-[#E8832A]">Wrong turn</p>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl">
            This road doesn&apos;t go anywhere.
          </h1>
          <p className="mx-auto mt-5 max-w-lg font-sans text-base leading-7 text-text/75">
            The page you were looking for isn&apos;t here. Let&apos;s get you back on
            the road to your Sri Lanka trip.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/tours"
              className="rounded-full bg-[#E08A1E] px-7 py-3 font-sans text-sm font-semibold text-forest transition-colors hover:bg-[#cf7c15]"
            >
              See our tours
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-forest/40 px-7 py-3 font-sans text-sm font-semibold transition-colors hover:bg-forest/5"
            >
              Contact Praneeth
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
