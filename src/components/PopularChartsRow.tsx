import PostCard from "@/components/PostCard";
import type { PostMeta } from "@/lib/format";

export default function PopularChartsRow({ posts }: { posts: PostMeta[] }) {
  if (!posts.length) return null;

  return (
    <section aria-label="Most loved charts" className="mt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-deep">
            Reader favorites
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
            Most loved charts
          </h2>
        </div>
        <span className="text-xs font-medium text-ink/50 sm:hidden">
          Swipe →
        </span>
      </div>

      <div className="-mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
        {posts.map((post) => (
          <div
            key={post.slug}
            className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
          >
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </section>
  );
}
