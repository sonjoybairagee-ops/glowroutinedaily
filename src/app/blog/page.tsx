import type { Metadata } from "next";
import LazyBlogBrowser from "@/components/LazyBlogBrowser";
import { getAllPosts } from "@/lib/posts";
import { PILLARS, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Skincare, Hair Care & Makeup Routines",
  description:
    "Browse every routine chart: skincare by skin type, Korean skincare, dark spots and barrier repair, hair growth routines, body care, glow-up checklists and beginner makeup charts.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `All Skincare, Hair Care & Makeup Routines | ${SITE_NAME}`,
    description:
      "Browse every routine chart: skincare by skin type, Korean skincare, dark spots and barrier repair, hair growth routines, body care, glow-up checklists and beginner makeup charts.",
    url: "/blog",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
};

export default function BlogPage() {
  const posts = getAllPosts().map(({ content: _content, ...meta }) => meta);
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        All routines
      </h1>
      <p className="mt-3 max-w-2xl text-ink/70">
        Simple, chart-based skincare, hair care and makeup routines. Pick your
        skin or hair type and follow the steps.
      </p>

      <LazyBlogBrowser posts={posts} pillars={PILLARS} />
    </div>
  );
}
