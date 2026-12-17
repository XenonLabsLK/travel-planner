import type { MetadataRoute } from "next";

// Required for the static Pages export (output: "export").
export const dynamic = "force-static";
import { SITE_URL } from "@/lib/tour-utils";

export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false";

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
