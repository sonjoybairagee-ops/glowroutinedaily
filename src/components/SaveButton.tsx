"use client";

import { HeartIcon } from "@/components/icons";
import { toggleSavedSlug, useSavedSlugs } from "@/lib/saved";

interface SaveButtonProps {
  slug: string;
  compact?: boolean;
}

export default function SaveButton({ slug, compact = false }: SaveButtonProps) {
  const saved = useSavedSlugs();
  const isSaved = saved.includes(slug);

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={isSaved ? "Remove from saved routines" : "Save routine"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSavedSlug(slug);
      }}
      className={`inline-flex items-center gap-1.5 ${
        compact
          ? `rounded-full border px-2.5 py-1 text-xs font-medium transition ${
              isSaved
                ? "border-rose/40 bg-blush/30 text-rose"
                : "border-blush/50 bg-white text-ink/70 hover:border-rose/40 hover:text-rose"
            }`
          : `no-print rounded-full border px-4 py-2 text-xs font-semibold transition ${
              isSaved
                ? "border-rose/40 bg-blush/30 text-rose"
                : "border-blush bg-white text-ink hover:bg-blush/20"
            }`
      }`}
    >
      <HeartIcon filled={isSaved} className="h-3.5 w-3.5" />
      {isSaved ? "Saved" : "Save"}
    </button>
  );
}
