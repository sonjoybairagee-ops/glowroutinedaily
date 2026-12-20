"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartIcon, SearchIcon } from "@/components/icons";
import { useSavedSlugs } from "@/lib/saved";
import { POPULAR_SEARCHES } from "@/lib/search";
import { SITE_NAME } from "@/lib/site";

const NAV = [
  { href: "/blog", label: "Routines" },
  { href: "/quiz", label: "Routine Quiz" },
  { href: "/mix-checker", label: "Mix Checker" },
  { href: "/checklist", label: "Checklist" },
  { href: "/category/korean-skincare", label: "Korean Skincare" },
  { href: "/category/hair-care", label: "Hair Care" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const savedCount = useSavedSlugs().length;

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || (href === "/blog" && pathname.startsWith("/blog/"));

  const activeClass = (href: string) =>
    isActive(href)
      ? "bg-blush/40 font-semibold text-ink"
      : "text-ink/80 hover:bg-blush/25 hover:text-ink";

  const savedBadge =
    savedCount > 0 ? (
      <span className="ml-1 rounded-full bg-rose px-1.5 py-0.5 text-[10px] font-bold text-white">
        {savedCount}
      </span>
    ) : null;

  return (
    <header className="sticky top-0 z-40 border-b border-blush/40 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {SITE_NAME}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-[13px] lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-2.5 py-1.5 transition ${activeClass(item.href)}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/saved"
            aria-current={pathname === "/saved" ? "page" : undefined}
            className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-1.5 transition ${activeClass(
              "/saved",
            )}`}
          >
            <HeartIcon filled={pathname === "/saved"} className="h-3.5 w-3.5" />
            <span className="ml-1.5">Saved</span>
            {savedBadge}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-expanded={searchOpen}
            aria-controls="site-search"
            aria-label="Search routines"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setOpen(false);
            }}
            className={`inline-flex items-center justify-center rounded-full border p-2 text-sm font-medium transition ${
              searchOpen
                ? "border-rose bg-rose text-white"
                : "border-blush/60 bg-white text-ink hover:bg-blush/20"
            }`}
          >
            <SearchIcon className="h-4 w-4" />
            <span className="sr-only">Search routines</span>
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            onClick={() => {
              setOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            className="rounded-full border border-blush/60 bg-white px-3 py-1.5 text-sm font-medium text-ink transition hover:bg-blush/20 lg:hidden"
          >
            {open ? "✕ Close" : "☰ Menu"}
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div
          id="site-search"
          className="border-t border-blush/30 bg-cream px-4 py-4 sm:px-6"
        >
          <div className="mx-auto max-w-5xl">
            <form action="/blog" method="get" role="search" className="flex gap-2">
              <label className="relative block flex-1">
                <span className="sr-only">Search routines</span>
                <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
                <input
                  type="search"
                  name="q"
                  autoFocus
                  placeholder="Try “dry skin treatment”, “dark spots” or “hair growth”"
                  className="w-full rounded-full border border-blush/60 bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink/45 focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-rose px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose/90"
              >
                Search
              </button>
            </form>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-ink/45">Popular:</span>
              {POPULAR_SEARCHES.map((item) => (
                <Link
                  key={item.query}
                  href={`/blog?q=${encodeURIComponent(item.query)}`}
                  onClick={() => setSearchOpen(false)}
                  className="rounded-full border border-blush/50 bg-white/70 px-3 py-1 text-ink/65 transition hover:border-rose/40 hover:text-rose"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-blush/30 bg-cream px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setSearchOpen(true);
              }}
              className="flex items-center gap-1.5 rounded-2xl px-3 py-2 text-left text-sm font-medium text-ink/85 transition hover:bg-blush/25 hover:text-ink"
            >
              <SearchIcon className="h-4 w-4 text-rose" />
              Search routines
            </button>
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-3 py-2 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-blush/35 font-semibold text-ink"
                    : "text-ink/85 hover:bg-blush/25 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/saved"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-1.5 rounded-2xl px-3 py-2 text-sm font-medium transition ${
                pathname === "/saved"
                  ? "bg-blush/35 font-semibold text-ink"
                  : "text-ink/85 hover:bg-blush/25 hover:text-ink"
              }`}
            >
              <HeartIcon
                filled={pathname === "/saved"}
                className="h-4 w-4 text-rose"
              />
              Saved
              {savedBadge}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
