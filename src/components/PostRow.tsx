import Link from "next/link";
import PillarIcon from "@/components/PillarIcon";
import SaveButton from "@/components/SaveButton";
import type { PostMeta } from "@/lib/format";
import { formatDate } from "@/lib/format";
import { pillarBySlug } from "@/lib/site";

/** Compact row used by the list view on /blog and category pages. */
export default function PostRow({ post }: { post: PostMeta }) {
  const pillar = pillarBySlug(post.category);

  return (
    <article className="group flex gap-4 rounded-2xl border border-blush/40 bg-white p-3 shadow-sm transition hover:border-rose/40 hover:shadow-md sm:p-4">
      {post.chartImage ? (
        <Link
          href={`/blog/${post.slug}`}
          aria-label={post.title}
          className="w-20 shrink-0 overflow-hidden rounded-xl bg-cream/60 sm:w-24"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.chartImage}
            alt=""
            loading="lazy"
            className="aspect-[2/3] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-sage-deep">
          {pillar ? (
            <>
              <PillarIcon slug={pillar.slug} className="h-3.5 w-3.5" />
              {pillar.name}
            </>
          ) : (
            post.category
          )}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink">
          <Link href={`/blog/${post.slug}`} className="transition group-hover:text-rose">
            {post.title}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/65">
          {post.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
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
