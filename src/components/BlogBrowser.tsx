"use client";

import { useMemo, useState } from "react";
import PillarIcon from "@/components/PillarIcon";
import PostCard from "@/components/PostCard";
import { HeartIcon } from "@/components/icons";
import type { PostMeta } from "@/lib/format";
import { useSavedSlugs } from "@/lib/saved";
import type { Pillar } from "@/lib/site";

interface BlogBrowserProps {
  posts: PostMeta[];
  pillars: Pillar[];
}

export default function BlogBrowser({ posts, pillars }: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const savedSlugs = useSavedSlugs();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeCategory === "saved" && !savedSlugs.includes(post.slug)) {
        return false;
      }
      if (
        activeCategory !== "all" &&
        activeCategory !== "saved" &&
        post.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [post.title, post.description, ...post.keywords]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [posts, query, activeCategory, savedSlugs]);

  return (
    <div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-sm">
          <span className="sr-only">Search routines</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skin type, concern, or step..."
            className="w-full rounded-full border border-blush/60 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </label>
        <p className="text-xs font-medium text-ink/55">
          Showing {filtered.length} of {posts.length}{" "}
          {posts.length === 1 ? "routine" : "routines"}
        </p>
      </div>

      <nav
        aria-label="Filter by category"
        className="mt-4 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm transition ${
            activeCategory === "all"
              ? "border-rose bg-rose text-white"
              : "border-blush/60 bg-white text-ink/80 hover:bg-blush/25"
          }`}
        >
          All
        </button>
        <button
          type="button"
          onClick={() => setActiveCategory("saved")}
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm transition ${
            activeCategory === "saved"
              ? "border-rose bg-rose text-white"
              : "border-blush/60 bg-white text-ink/80 hover:bg-blush/25"
          }`}
        >
          <HeartIcon filled className="h-3.5 w-3.5" />
          Saved ({savedSlugs.length})
        </button>
        {pillars.map((pillar) => (
          <button
            key={pillar.slug}
            type="button"
            onClick={() => setActiveCategory(pillar.slug)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm transition ${
              activeCategory === pillar.slug
                ? "border-rose bg-rose text-white"
                : "border-blush/60 bg-white text-ink/80 hover:bg-blush/25"
            }`}
          >
            <PillarIcon slug={pillar.slug} className="h-4 w-4" />
            {pillar.name}
          </button>
        ))}
      </nav>

      {filtered.length ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-blush bg-white/60 px-6 py-12 text-center">
          <p className="text-ink/75">
            No routines match &ldquo;{query.trim() || activeCategory}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-4 rounded-full border border-blush bg-white px-5 py-2 text-sm font-medium text-rose transition hover:bg-blush/20"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
