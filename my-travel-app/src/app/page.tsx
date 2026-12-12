import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import { GuideSection } from "@/components/home/GuideSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { PrivateToursSection } from "@/components/home/ToursSection";
import { PrivateToursCarousel } from "@/components/tours/PrivateToursCarousel";
import { client } from "@/sanity/client";
import { REVALIDATE } from "@/config/content-freshness";
import { GUIDE_SECTION_QUERY } from "@/sanity/queries/arch";
import { getHomeDestinations } from "@/sanity/queries/destinations";
import { getHomeTours } from "@/sanity/queries/tours";

export default async function HomePage() {
  const [guideData, destinations, tours] = await Promise.all([
    client.fetch(
      GUIDE_SECTION_QUERY,
      {},
      { next: { revalidate: REVALIDATE.staticConfig } },
    ),
    getHomeDestinations(),
    getHomeTours(),
  ]);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <GuideSection data={guideData} />
        <DestinationsSection destinations={destinations} />
        <PrivateToursSection />
        <PrivateToursCarousel tours={tours} />
      </main>
    </>
  );
}
