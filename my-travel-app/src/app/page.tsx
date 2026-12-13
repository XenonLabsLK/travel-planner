import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/home/HeroSection";
import { GuideSection } from "@/components/home/GuideSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { PrivateToursSection } from "@/components/home/ToursSection";
import { WhyTravelWithPraneethSection } from "@/components/home/WhyChooseUsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { client } from "@/sanity/client";
import { REVALIDATE } from "@/config/content-freshness";
import { GUIDE_SECTION_QUERY } from "@/sanity/queries/arch";
import { getHomeDestinations } from "@/sanity/queries/destinations";
import { getHomeTours } from "@/sanity/queries/tours";
import { getHomeReviews } from "@/sanity/queries/reviews";
import { getPlanJourneyImages } from "@/sanity/queries/homePage";
import { PlanJourneySection } from "@/components/home/LastSection";
import { Footer } from "@/components/layout/Footer";

const homeTitle = "Private Sri Lanka Tours and Packages | Praneeth Tours";
const homeDescription =
  "Explore private Sri Lanka tours with Praneeth Tours. Discover tour options and start planning a Sri Lanka trip that fits your travel interests.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  openGraph: {
    type: "website",
    siteName: "Praneeth Tours",
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    card: "summary",
    title: homeTitle,
    description: homeDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default async function HomePage() {
  const [
    guideData,
    destinations,
    tours,
    reviews,
    planJourneyImages,
  ] = await Promise.all([
    client.fetch(GUIDE_SECTION_QUERY, {}, { next: { revalidate: 60 } }),
    getHomeDestinations(),
    getHomeTours(),
    getHomeReviews(),
    getPlanJourneyImages(),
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
        <TestimonialsSection reviews={reviews} />
        <PlanJourneySection
          data={planJourneyImages}
          ctaHref="/plan-journey"
        />
        <Footer />
      </main>
    </>
  );
}