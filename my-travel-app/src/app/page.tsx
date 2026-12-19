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
import { getHomeReviews, getOverallRatings } from "@/sanity/queries/reviews";
import { getHomeFeaturedBlogPosts } from "@/sanity/queries/blog";
import { getPlanJourneyImages } from "@/sanity/queries/homePage";
import { PlanJourneySection } from "@/components/home/LastSection";
import { HomeBlogSection } from "@/components/home/HomeBlogSection";
import { LotusPageBreaker } from "@/components/tours/LotusPageBreaker";
import { Footer } from "@/components/layout/Footer";

import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, SITE_NAME, SITE_URL } from "@/lib/tour-utils";

const homeTitle = "Private Sri Lanka Tours with a Local Driver | Travel with Praneeth";
const homeDescription =
  "Private Sri Lanka day trips and multi-day tours from Sigiriya. Praneeth drives you personally, with licensed guides arranged at cultural sites. Plan by WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: homeTitle,
    description: homeDescription,
    url: SITE_URL,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Travel with Praneeth — Private Sri Lanka Tours",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/og-image.png"],
  },
};

export default async function HomePage() {
  const [
    guideData,
    destinations,
    tours,
    reviews,
    featuredBlogPosts,
    planJourneyImages,
    overallRatings,
  ] = await Promise.all([
    client.fetch(GUIDE_SECTION_QUERY, {}, { next: { revalidate: REVALIDATE.frequentSingleton } }),
    getHomeDestinations(),
    getHomeTours(),
    getHomeReviews(),
    getHomeFeaturedBlogPosts(),
    getPlanJourneyImages(),
    getOverallRatings(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
      },
      {
        "@type": ["TravelAgency", "LocalBusiness"],
        name: SITE_NAME,
        url: SITE_URL,
        telephone: CONTACT_PHONE,
        email: CONTACT_EMAIL,
        image: `${SITE_URL}/images/Homepage/Hero/sigiriya.webp`,
        description: homeDescription,
        address: { "@type": "PostalAddress", ...CONTACT_ADDRESS },
        areaServed: [
          "Sigiriya",
          "Dambulla",
          "Kandy",
          "Polonnaruwa",
          "Anuradhapura",
          "Ella",
        ],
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
      <main>
        <HeroSection images={planJourneyImages?.heroImages} />
        <GuideSection data={guideData} overallRatings={overallRatings} />
        <DestinationsSection destinations={destinations} />
        <PrivateToursSection tours={tours} />
        <WhyTravelWithPraneethSection />
        <TestimonialsSection reviews={reviews} />
        {featuredBlogPosts.length > 0 ? (
          <>
            <LotusPageBreaker bare />
            <HomeBlogSection posts={featuredBlogPosts} />
          </>
        ) : null}
        <PlanJourneySection
          data={planJourneyImages}
          ctaHref="/contact"
        />
        <Footer />
      </main>
    </>
  );
}