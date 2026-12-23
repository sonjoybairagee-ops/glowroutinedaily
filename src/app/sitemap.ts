import type { MetadataRoute } from "next";
import { blogPagePath, getBlogTotalPages } from "@/lib/blog-pages";
import { getAllPosts } from "@/lib/posts";
import { PILLARS, SITE_URL } from "@/lib/site";

// Required so the sitemap is generated during static export.
export const dynamic = "force-static";

function toDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

/** Last real content change for a post: `updated` when present, else `date`. */
function contentDate(post: { date: string; updated?: string }): string {
  return post.updated ?? post.date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  // Newest real content change across the archive — used only for the home,
  // /blog and paginated archive URLs, which all surface the latest posts.
  const latestContent = posts.reduce((latest, post) => {
    const value = contentDate(post);
    return value > latest ? value : latest;
  }, "");
  const latestContentDate = latestContent ? toDate(latestContent) : undefined;
  const latestFields = latestContentDate
    ? { lastModified: latestContentDate }
    : {};

  const totalBlogPages = getBlogTotalPages(posts.length);

  const home: MetadataRoute.Sitemap[number] = {
    url: SITE_URL,
    ...latestFields,
    priority: 1.0,
  };

  const blog: MetadataRoute.Sitemap[number] = {
    url: `${SITE_URL}/blog`,
    ...latestFields,
    priority: 0.8,
  };

  const blogPages: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(0, totalBlogPages - 1) },
    (_, index) => {
      const page = index + 2;
      return {
        url: `${SITE_URL}${blogPagePath(page)}`,
        ...latestFields,
        priority: 0.4,
      };
    },
  );

  const categories: MetadataRoute.Sitemap = PILLARS.map((pillar) => {
    const newest = posts
      .filter((post) => post.category === pillar.slug)
      .reduce((latest, post) => {
        const value = contentDate(post);
        return value > latest ? value : latest;
      }, "");
    return {
      url: `${SITE_URL}/category/${pillar.slug}`,
      ...(newest ? { lastModified: toDate(newest) } : {}),
      priority: 0.8,
    };
  });

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: toDate(contentDate(post)),
    priority: 0.7,
  }));

  // Tool and static pages have no real per-page change date: omit lastModified
  // rather than stamping build time, and do not emit changeFrequency anywhere.
  const toolPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/checklist`, priority: 0.5 },
    { url: `${SITE_URL}/quiz`, priority: 0.5 },
    { url: `${SITE_URL}/mix-checker`, priority: 0.5 },
  ];

  const aboutPage: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/about`, priority: 0.5 },
  ];

  const legalPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/contact`, priority: 0.3 },
    { url: `${SITE_URL}/privacy`, priority: 0.3 },
    { url: `${SITE_URL}/disclaimer`, priority: 0.3 },
  ];

  return [
    home,
    blog,
    ...blogPages,
    ...categories,
    ...postEntries,
    ...toolPages,
    ...aboutPage,
    ...legalPages,
  ];
  // /download/* pages are intentionally excluded (noindex).
}
