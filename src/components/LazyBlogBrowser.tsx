"use client";

import dynamic from "next/dynamic";
import type { PostMeta } from "@/lib/format";
import type { PopularSearch } from "@/lib/search";
import type { Pillar } from "@/lib/site";

/**
 * Code-split wrapper for the post browser on /blog and category pages.
 * Rendering stays on the server so the full post list is still in the HTML for
 * search engines; only the interactive filtering code is loaded separately.
 */
const BlogBrowser = dynamic(() => import("@/components/BlogBrowser"), {
  loading: () => (
    <div
      aria-busy="true"
      className="mt-10 rounded-3xl border border-dashed border-blush bg-white/60 px-6 py-12 text-center text-sm text-ink/60"
    >
      Loading routines…
    </div>
  ),
});

export default function LazyBlogBrowser({
  posts,
  pillars,
  indexUrl,
  totalCount,
  showCategoryFilter,
  showSavedFilter,
  popularSearches,
  searchAllHref,
}: {
  posts: PostMeta[];
  pillars: Pillar[];
  indexUrl?: string;
  totalCount?: number;
  showCategoryFilter?: boolean;
  showSavedFilter?: boolean;
  popularSearches?: PopularSearch[];
  searchAllHref?: string;
}) {
  return (
    <BlogBrowser
      posts={posts}
      pillars={pillars}
      indexUrl={indexUrl}
      totalCount={totalCount}
      showCategoryFilter={showCategoryFilter}
      showSavedFilter={showSavedFilter}
      popularSearches={popularSearches}
      searchAllHref={searchAllHref}
    />
  );
}
