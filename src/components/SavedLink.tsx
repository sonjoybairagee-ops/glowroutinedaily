"use client";

import Link from "next/link";
import { useSavedSlugs } from "@/lib/saved";

/** Footer link with a live count of saved routines (localStorage). */
export default function SavedLink({ className = "" }: { className?: string }) {
  const count = useSavedSlugs().length;
  return (
    <Link href="/saved" className={className}>
      Saved{count > 0 ? ` (${count})` : ""}
    </Link>
  );
}
