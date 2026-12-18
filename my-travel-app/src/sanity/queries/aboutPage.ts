import { REVALIDATE } from "@/config/content-freshness";
import { client } from "@/sanity/client";
import type { CustomerReviewItem } from "./reviews";

export type AboutHeroData = {
  paragraphOne?: string | null;
  paragraphTwo?: string | null;
  archImageUrl?: string | null;
  archImageAlt?: string | null;
};

export type GuestPhotoItem = {
  _key?: string;
  url?: string | null;
  alt?: string | null;
};

export type GuideDetailsData = {
  imageUrl?: string | null;
  imageAlt?: string | null;
  licence?: string | null;
  languages?: string[] | null;
  pickups?: string[] | null;
};

export type AboutPageData = {
  hero?: AboutHeroData | null;
  tourCount?: string | null;
  guestPhotos?: GuestPhotoItem[] | null;
  guideDetails?: GuideDetailsData | null;
  featuredReview?: CustomerReviewItem | null;
};

export const aboutPageQuery = `
  *[_type == "aboutPage"][0] {
    hero {
      paragraphOne,
      paragraphTwo,
      "archImageUrl": coalesce(archImage.asset->url + "?w=1000&q=85&fm=webp", null),
      "archImageAlt": archImage.alt
    },
    tourCount,
    guestPhotos[0...6] {
      _key,
      "url": coalesce(asset->url + "?w=900&q=85&fm=webp", null),
      alt
    },
    guideDetails {
      "imageUrl": coalesce(image.asset->url + "?w=1200&q=85&fm=webp", null),
      "imageAlt": image.alt,
      licence,
      languages,
      pickups
    },
    "featuredReview": *[_type == "testimonials" && _id == "testimonials"][0].reviews[
      showOnAboutPage == true &&
      showOnWebsite == true &&
      permissionConfirmed == true &&
      defined(quote) &&
      defined(reviewerName) &&
      defined(source) &&
      defined(stars)
    ][0] {
      _key,
      quote,
      reviewerName,
      source,
      stars,
      sourceUrl,
      reviewDate,
      experienceDate,
      platformVerified,
      tourTag,
      tripSubtitle
    }
  }
`;

export async function getAboutPageData(): Promise<AboutPageData | null> {
  return client
    .withConfig({ perspective: "published" })
    .fetch<AboutPageData | null>(
      aboutPageQuery,
      {},
      {
        next: {
          revalidate: REVALIDATE.frequentSingleton,
          tags: ["sanity:aboutPage", "sanity:testimonials"],
        },
      },
    );
}