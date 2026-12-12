import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import { GuideSection } from "@/components/home/GuideSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { PrivateToursSection } from "@/components/home/ToursSection";
import { client } from "@/sanity/client";
import { GUIDE_SECTION_QUERY } from "@/sanity/queries/arch";
import { getHomeDestinations } from "@/sanity/queries/destinations";
import { getHomeTours } from "@/sanity/queries/tours";
import { WhyTravelWithPraneethSection } from "@/components/home/WhyChooseUsSection";

export default async function HomePage() {
  const [guideData, destinations, tours] = await Promise.all([
    client.fetch(
      GUIDE_SECTION_QUERY,
      {},
      { next: { revalidate: 60 } },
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
        <PrivateToursSection tours={tours} />
        <WhyTravelWithPraneethSection />
      </main>
    </>
  );
}
