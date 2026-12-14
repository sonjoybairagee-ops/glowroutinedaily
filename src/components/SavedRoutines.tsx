"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import type { PostMeta } from "@/lib/format";
import { useSavedSlugs } from "@/lib/saved";

export default function SavedRoutines({ posts }: { posts: PostMeta[] }) {
  const savedSlugs = useSavedSlugs();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <p className="mt-8 text-sm text-ink/55" aria-hidden>
        Loading saved routines…
      </p>
    );
  }

  const saved = posts.filter((post) => savedSlugs.includes(post.slug));

  if (!saved.length) {
    return (
      <div className="mt-8 rounded-3xl border border-dashed border-blush bg-white/60 px-6 py-12 text-center">
        <p className="font-display text-xl font-semibold text-ink">
          Nothing saved yet
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/70">
          Tap <span className="font-semibold text-ink">Save</span> on any
          routine and it will wait for you here — no account needed.
        </p>
        <Link
          href="/blog"
          className="mt-5 inline-block rounded-full bg-rose px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose/90"
        >
          Browse all routines
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mt-4 text-sm text-ink/60">
        {saved.length} {saved.length === 1 ? "routine" : "routines"} saved on
        this device.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
}
