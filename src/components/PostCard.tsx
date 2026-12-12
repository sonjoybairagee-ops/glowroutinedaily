import Link from "next/link";
import SaveButton from "@/components/SaveButton";
import type { PostMeta } from "@/lib/format";
import { formatDate } from "@/lib/format";
import { pillarBySlug } from "@/lib/site";

export default function PostCard({ post }: { post: PostMeta }) {
  const pillar = pillarBySlug(post.category);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-blush/40 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-rose/40 hover:shadow-md">
      {post.chartImage ? (
        <Link
          href={`/blog/${post.slug}`}
          aria-label={post.title}
          className="overflow-hidden bg-cream/60"
        >
          {/* Plain <img>: static export + SVG charts, no optimizer needed. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.chartImage}
            alt={`${post.title} — routine chart`}
            loading="lazy"
            className="aspect-[2/3] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-sage-deep">
          {pillar ? `${pillar.emoji} ${pillar.name}` : post.category}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
          <Link href={`/blog/${post.slug}`} className="transition group-hover:text-rose">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
          {post.description}
        </p>
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-blush/25 pt-3 text-xs">
          <span className="text-ink/50">{formatDate(post.date)}</span>
          <div className="flex items-center gap-2">
            <SaveButton slug={post.slug} compact />
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold text-rose transition group-hover:translate-x-0.5"
            >
              Read →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
