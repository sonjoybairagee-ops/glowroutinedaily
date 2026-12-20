"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import PillarIcon from "@/components/PillarIcon";
import PostCard from "@/components/PostCard";
import PostRow from "@/components/PostRow";
import { HeartIcon, SearchIcon } from "@/components/icons";
import type { PostMeta } from "@/lib/format";
import { useSavedSlugs } from "@/lib/saved";
import { POPULAR_SEARCHES, searchPosts, type PopularSearch } from "@/lib/search";
import type { Pillar } from "@/lib/site";

interface BlogBrowserProps {
  posts: PostMeta[];
  pillars: Pillar[];
  /** Optional build-time JSON index URL (e.g. /search-index.json) for full-site search when SSR only passes a slice. */
  indexUrl?: string;
  /** Optional total post count to display before the full JSON index finishes loading. */
  totalCount?: number;
  /** Hide the category/saved filter row (used on category pages). */
  showCategoryFilter?: boolean;
  showSavedFilter?: boolean;
  popularSearches?: PopularSearch[];
  /** Optional link shown when a search has no results (e.g. search all categories). */
  searchAllHref?: string;
}

type ViewMode = "grid" | "list";

export default function BlogBrowser({
  posts,
  pillars,
  indexUrl,
  totalCount,
  showCategoryFilter = true,
  showSavedFilter = true,
  popularSearches = POPULAR_SEARCHES,
  searchAllHref,
}: BlogBrowserProps) {
  const [allPosts, setAllPosts] = useState<PostMeta[]>(posts);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [view, setView] = useState<ViewMode>("grid");
  const [urlReady, setUrlReady] = useState(false);
  const savedSlugs = useSavedSlugs();

  useEffect(() => {
    setAllPosts(posts);
  }, [posts]);

  useEffect(() => {
    if (!indexUrl) return;
    let cancelled = false;
    fetch(indexUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PostMeta[] | null) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setAllPosts(data);
        }
      })
      .catch(() => {
        // Fallback to SSR posts if index fetch fails
      });
    return () => {
      cancelled = true;
    };
  }, [indexUrl]);

  // Static export: read ?q= from the URL after hydration, then keep it in sync
  // so search results can be shared or bookmarked. The full post list is still
  // in the prerendered HTML for search engines.
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
    };
    syncFromUrl();
    setUrlReady(true);
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  useEffect(() => {
    if (!urlReady) return;
    const url = new URL(window.location.href);
    const trimmed = query.trim();
    if (trimmed) url.searchParams.set("q", trimmed);
    else url.searchParams.delete("q");
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, [query, urlReady]);

  const filtered = useMemo(() => {
    let list = allPosts;
    if (activeCategory === "saved") {
      list = list.filter((post) => savedSlugs.includes(post.slug));
    } else if (activeCategory !== "all") {
      list = list.filter((post) => post.category === activeCategory);
    }
    return searchPosts(list, query);
  }, [allPosts, query, activeCategory, savedSlugs]);

  const totalPostsCount = totalCount ?? allPosts.length;

  const trimmedQuery = query.trim();
  const showFilterRow = showCategoryFilter || showSavedFilter;

  return (
    <div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-md">
          <span className="sr-only">Search routines</span>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: dry skin treatment, dark spots, hair growth..."
            className="w-full rounded-full border border-blush/60 bg-white py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-ink/45 focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink/45 transition hover:bg-blush/30 hover:text-ink"
            >
              ×
            </button>
          ) : null}
        </label>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <p className="text-xs font-medium text-ink/55" aria-live="polite">
            {trimmedQuery
              ? `${filtered.length} result${filtered.length === 1 ? "" : "s"} for “${trimmedQuery}”`
              : `Showing ${filtered.length} of ${totalPostsCount} ${
                  totalPostsCount === 1 ? "routine" : "routines"
                }`}
          </p>
          <div
            role="group"
            aria-label="Result view"
            className="flex items-center gap-1 rounded-full border border-blush/60 bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                view === "grid"
                  ? "bg-rose text-white"
                  : "text-ink/65 hover:bg-blush/25"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                view === "list"
                  ? "bg-rose text-white"
                  : "text-ink/65 hover:bg-blush/25"
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {showFilterRow ? (
        <nav
          aria-label="Filter by category"
          className="mt-4 flex flex-wrap gap-2"
        >
          {showCategoryFilter ? (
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
          ) : null}
          {showSavedFilter ? (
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
          ) : null}
          {showCategoryFilter
            ? pillars.map((pillar) => (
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
              ))
            : null}
        </nav>
      ) : null}

      {popularSearches.length ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-ink/45">Popular:</span>
          {popularSearches.map((item) => (
            <button
              key={item.query}
              type="button"
              onClick={() => setQuery(item.query)}
              className={`rounded-full border px-3 py-1 transition ${
                trimmedQuery.toLowerCase() === item.query.toLowerCase()
                  ? "border-rose/60 bg-blush/30 text-rose"
                  : "border-blush/50 bg-white/70 text-ink/65 hover:border-rose/40 hover:text-rose"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}

      {filtered.length ? (
        view === "list" ? (
          <div className="mt-6 flex flex-col gap-3">
            {filtered.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-blush bg-white/60 px-6 py-12 text-center">
          <p className="text-ink/75">
            {trimmedQuery
              ? `No routines match “${trimmedQuery}”.`
              : "No routines here yet."}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/60">
            Try a broader word like “dry”, “acne”, “dark spots” or “hair”, or
            pick a popular search below.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {popularSearches.slice(0, 5).map((item) => (
              <button
                key={item.query}
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setQuery(item.query);
                }}
                className="rounded-full border border-blush/60 bg-white px-3 py-1.5 text-xs font-medium text-ink/70 transition hover:border-rose/40 hover:text-rose"
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
            className="mt-5 rounded-full border border-blush bg-white px-5 py-2 text-sm font-medium text-rose transition hover:bg-blush/20"
          >
            Clear filters
          </button>
          {searchAllHref ? (
            <p className="mt-3 text-xs text-ink/55">
              Or{" "}
              <Link href={searchAllHref} className="font-semibold text-rose hover:underline">
                search all routines
              </Link>
              .
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
