import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import { GuideSection } from "@/components/home/GuideSection";
import { client } from "@/sanity/lib/client";
import { GUIDE_SECTION_QUERY } from "@/sanity/lib/queries";

export default async function HomePage() {
  const guideData = await client.fetch(
    GUIDE_SECTION_QUERY,
    {},
    { next: { revalidate: 60 } }
  );
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <GuideSection data={guideData} />
      </main>
    </>
  );
}