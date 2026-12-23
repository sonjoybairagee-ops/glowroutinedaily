import Link from "next/link";
import type { PostMeta } from "@/lib/format";
import { pillarBySlug } from "@/lib/site";

export default function PostCard({ post }: { post: PostMeta }) {
  const pillar = pillarBySlug(post.category);
  const cardImage = post.coverImage ?? post.chartImage;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-blush/40 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-rose/40 hover:shadow-md">
      {cardImage ? (
        <Link
          href={`/blog/${post.slug}`}
          aria-label={post.title}
          className="block aspect-[16/10] w-full overflow-hidden bg-cream/60"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cardImage}
            alt={post.title}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className={`h-full w-full transition duration-500 group-hover:scale-[1.02] ${
              post.coverImage ? "object-contain" : "object-cover object-top"
            }`}
          />
        </Link>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-sage-deep">
          {pillar ? pillar.name : post.category}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-display text-lg font-semibold leading-snug text-ink">
          <Link
            href={`/blog/${post.slug}`}
            className="transition group-hover:text-rose"
          >
            {post.title}
          </Link>
        </h3>
        {/* CSS line-clamp keeps the full description in the HTML (no mid-word
            JS truncation) and clamps visually to three lines. */}
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/70">
          {post.description}
        </p>
        <div className="mt-3 pt-2">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-rose transition group-hover:translate-x-0.5"
          >
            Read chart →
          </Link>
        </div>
      </div>
    </article>
  );
}
