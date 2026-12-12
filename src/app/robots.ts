import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Required so robots.txt is generated during static export.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/download/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
