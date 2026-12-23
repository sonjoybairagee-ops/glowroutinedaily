import type { Metadata } from "next";
import BlogArchive from "@/components/BlogArchive";
import {
  blogPagePath,
  getBlogTotalPages,
} from "@/lib/blog-pages";
import { getAllPosts } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const totalPages = getBlogTotalPages(getAllPosts().length);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page: rawPage } = await params;
  const page = Number(rawPage);
  const totalPages = getBlogTotalPages(getAllPosts().length);
  if (!Number.isInteger(page) || page < 2 || page > totalPages) return {};

  const title = `All Skincare & Hair Care Routines — Page ${page}`;
  const description = `Page ${page} of ${totalPages}: browse our routine charts for skincare by skin type, Korean skincare, dark spots, barrier repair, hair growth, body care and makeup.`;
  const path = blogPagePath(page);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      images: [{ url: "/og-default.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/og-default.png"],
    },
    pagination: {
      previous: `${SITE_URL}${blogPagePath(page - 1)}`,
      ...(page < totalPages
        ? { next: `${SITE_URL}${blogPagePath(page + 1)}` }
        : {}),
    },
  };
}

export default async function BlogPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  return <BlogArchive page={Number(page)} />;
}
