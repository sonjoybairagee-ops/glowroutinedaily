import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { PILLARS, SITE_URL } from "@/lib/site";

// Required so the sitemap is generated during static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/blog", "/checklist", "/quiz", "/mix-checker", "/about", "/contact", "/privacy", "/disclaimer"];
  const now = new Date();

  return [
    ...staticPages.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...PILLARS.map((pillar) => ({
      url: `${SITE_URL}/category/${pillar.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getAllPosts().map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(`${post.updated ?? post.date}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    // /download/* pages are intentionally excluded (noindex).
  ];
}
