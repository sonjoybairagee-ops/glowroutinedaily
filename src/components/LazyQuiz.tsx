"use client";

import dynamic from "next/dynamic";
import type { PostMeta } from "@/lib/format";

/**
 * The quiz is interactive only, so it can safely load on the client after the
 * page shell — keeping the React/question code out of the initial bundle.
 */
const RoutineQuiz = dynamic(() => import("@/components/RoutineQuiz"), {
  ssr: false,
  loading: () => (
    <div
      aria-busy="true"
      className="mt-8 rounded-3xl border border-blush/50 bg-white p-6 shadow-sm sm:p-8"
    >
      <p className="text-sm font-semibold text-ink/60">
        Loading the routine finder…
      </p>
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-cream">
        <div className="h-full w-1/3 rounded-full bg-blush/60" />
      </div>
    </div>
  ),
});

export default function LazyQuiz({ posts }: { posts: PostMeta[] }) {
  return <RoutineQuiz posts={posts} />;
}
