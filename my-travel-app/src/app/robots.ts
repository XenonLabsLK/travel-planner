import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/tour-utils";

export default function robots(): MetadataRoute.Robots {
  const isPreview =
    process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false" ||
    process.env.VERCEL_ENV === "preview";

  if (isPreview) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
