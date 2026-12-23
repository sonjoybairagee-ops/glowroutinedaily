"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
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
  /** How many cards to show initially (defaults to pageSize). */
  initialVisibleCount?: number;
  /** Step used by "Load more" and when a search/filter resets the list (default 12). */
  pageSize?: number;
  /**
   * True on server-paginated archives (/blog). With no search or filter active,
   * the browser shows exactly the SSR `posts` slice for this page instead of
   * slicing the full search index; search/filter still runs across every post.
   */
  paginated?: boolean;
  /** 0-based index of the first SSR post, for the "Showing X–Y of Z" label. */
  startIndex?: number;
  /** Server-rendered pagination controls, shown only in the paginated "all" view. */
  pagination?: ReactNode;
}

const CHIP_LABELS: Record<string, string> = {
  "skincare-routine": "Skincare by Skin Type",
  "korean-skincare": "Korean Skincare",
  "skin-concerns": "Dark Spots & Barrier",
  "hair-care": "Hair Care",
  "body-care-glow-up": "Body & Glow-Up",
  "makeup-beauty": "Makeup & Beauty",
};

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
  initialVisibleCount,
  pageSize = 12,
  paginated = false,
  startIndex = 0,
  pagination,
}: BlogBrowserProps) {
  const [allPosts, setAllPosts] = useState<PostMeta[]>(posts);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [view, setView] = useState<ViewMode>("grid");
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount ?? pageSize);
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

  // Static export: read ?q= and ?cat= from the URL after hydration, then keep
  // them in sync so search/filter results can be shared and work with Back.
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
      const cat = params.get("cat") ?? "all";
      const validCat =
        cat === "all" ||
        cat === "saved" ||
        pillars.some((p) => p.slug === cat);
      setActiveCategory(validCat ? cat : "all");
    };
    syncFromUrl();
    setUrlReady(true);
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [pillars]);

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

  function selectCategory(nextCat: string) {
    setActiveCategory(nextCat);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (nextCat === "all") url.searchParams.delete("cat");
    else url.searchParams.set("cat", nextCat);
    window.history.pushState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }

  const trimmedQuery = query.trim();
  // On paginated archives the untouched view is the SSR page slice. As soon as
  // the visitor searches or filters, results come from the full post set.
  const isPaginatedView =
    paginated && activeCategory === "all" && !trimmedQuery;

  const filtered = useMemo(() => {
    if (isPaginatedView) return posts;
    let list = allPosts;
    if (activeCategory === "saved") {
      list = list.filter((post) => savedSlugs.includes(post.slug));
    } else if (activeCategory !== "all") {
      list = list.filter((post) => post.category === activeCategory);
    }
    return searchPosts(list, query);
  }, [allPosts, query, activeCategory, savedSlugs, isPaginatedView, posts]);

  const totalPostsCount = totalCount ?? allPosts.length;
  const visiblePosts = isPaginatedView
    ? filtered
    : filtered.slice(0, visibleCount);
  const remainingCount = isPaginatedView
    ? 0
    : Math.max(0, filtered.length - visiblePosts.length);

  useEffect(() => {
    setVisibleCount(pageSize);
  }, [query, activeCategory, pageSize]);

  const countLabel = trimmedQuery
    ? `${filtered.length} result${filtered.length === 1 ? "" : "s"} for “${trimmedQuery}”`
    : isPaginatedView
      ? `Showing ${startIndex + 1}–${startIndex + visiblePosts.length} of ${totalPostsCount} ${
          totalPostsCount === 1 ? "routine" : "routines"
        }`
      : `Showing ${visiblePosts.length} of ${
          activeCategory === "all" ? totalPostsCount : filtered.length
        } ${totalPostsCount === 1 ? "routine" : "routines"}`;

  const showFilterRow = showCategoryFilter || showSavedFilter;

  return (
    <div>
      <div className="sticky top-[57px] z-30 -mx-4 border-b border-blush/30 bg-cream/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-b-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block w-full sm:max-w-md">
            <span className="sr-only">Search routines</span>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: dry skin treatment, dark spots, hair growth..."
              className="min-h-[44px] w-full rounded-full border border-blush/60 bg-white py-2.5 pl-10 pr-11 text-sm text-ink placeholder:text-ink/45 focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-ink/45 transition hover:bg-blush/30 hover:text-ink"
              >
                ×
              </button>
            ) : null}
          </label>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <p className="text-xs font-medium text-ink/55" aria-live="polite">
              {countLabel}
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
                className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-medium transition ${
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
                className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-medium transition ${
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
            className="mt-3 flex gap-2 overflow-x-auto pb-1 sm:mt-4 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {showCategoryFilter ? (
              <button
                type="button"
                onClick={() => selectCategory("all")}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition ${
                  activeCategory === "all"
                    ? "border-rose bg-rose text-white"
                    : "border-blush/60 bg-white text-ink/80 hover:bg-blush/25"
                }`}
              >
                All
              </button>
            ) : null}
            {showCategoryFilter
              ? pillars.map((pillar) => (
                  <button
                    key={pillar.slug}
                    type="button"
                    onClick={() => selectCategory(pillar.slug)}
                    className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition ${
                      activeCategory === pillar.slug
                        ? "border-rose bg-rose text-white"
                        : "border-blush/60 bg-white text-ink/80 hover:bg-blush/25"
                    }`}
                  >
                    <PillarIcon slug={pillar.slug} className="h-4 w-4" />
                    {CHIP_LABELS[pillar.slug] ?? pillar.name}
                  </button>
                ))
              : null}
            {showSavedFilter ? (
              <button
                type="button"
                onClick={() => selectCategory("saved")}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition ${
                  activeCategory === "saved"
                    ? "border-rose bg-rose text-white"
                    : "border-blush/60 bg-white text-ink/80 hover:bg-blush/25"
                }`}
              >
                <HeartIcon filled className="h-3.5 w-3.5" />
                Saved ({savedSlugs.length})
              </button>
            ) : null}
          </nav>
        ) : null}
      </div>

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
        <>
          {view === "list" ? (
            <div className="mt-6 flex flex-col gap-3">
              {visiblePosts.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}

          {remainingCount > 0 ? (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + pageSize)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-blush bg-white px-7 py-2.5 text-sm font-semibold text-rose shadow-sm transition hover:-translate-y-0.5 hover:border-rose/50 hover:bg-blush/15"
              >
                Load more ({remainingCount} remaining)
              </button>
            </div>
          ) : null}

          {isPaginatedView && pagination ? pagination : null}
        </>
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
                  selectCategory("all");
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
              selectCategory("all");
            }}
            className="mt-5 min-h-[44px] rounded-full border border-blush bg-white px-5 py-2 text-sm font-medium text-rose transition hover:bg-blush/20"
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
