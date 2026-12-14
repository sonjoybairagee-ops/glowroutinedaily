"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartIcon } from "@/components/icons";
import { useSavedSlugs } from "@/lib/saved";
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
  const pathname = usePathname();
  const savedCount = useSavedSlugs().length;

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
          className="flex items-center gap-2.5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {SITE_NAME}
          </span>
        </Link>

        <nav className="hidden items-center gap-1.5 text-sm lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-2.5 py-1.5 transition ${activeClass(item.href)}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/saved"
            aria-current={pathname === "/saved" ? "page" : undefined}
            className={`inline-flex items-center rounded-full px-2.5 py-1.5 transition ${activeClass(
              "/saved",
            )}`}
          >
            <HeartIcon filled={pathname === "/saved"} className="h-3.5 w-3.5" />
            <span className="ml-1.5">Saved</span>
            {savedBadge}
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-full border border-blush/60 bg-white px-3 py-1.5 text-sm font-medium text-ink transition hover:bg-blush/20 lg:hidden"
        >
          {open ? "✕ Close" : "☰ Menu"}
        </button>
      </div>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-blush/30 bg-cream px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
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
