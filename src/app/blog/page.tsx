import type { Metadata } from "next";
import BlogArchive from "@/components/BlogArchive";
import { getAllPosts } from "@/lib/posts";
import { getBlogTotalPages } from "@/lib/blog-pages";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = "All Skincare, Hair Care & Makeup Routines";
const DESCRIPTION =
  "Browse every routine chart: skincare by skin type, Korean skincare, dark spots, barrier repair, hair growth, body care, glow-up checklists and beginner makeup.";

export function generateMetadata(): Metadata {
  const totalPages = getBlogTotalPages(getAllPosts().length);
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: "/blog" },
    openGraph: {
      title: `${TITLE} | ${SITE_NAME}`,
      description: DESCRIPTION,
      url: "/blog",
      images: [{ url: "/og-default.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${TITLE} | ${SITE_NAME}`,
      description: DESCRIPTION,
      images: ["/og-default.png"],
    },
    pagination:
      totalPages > 1 ? { next: `${SITE_URL}/blog/page/2` } : undefined,
  };
}

export default function BlogPage() {
  return <BlogArchive page={1} />;
}
