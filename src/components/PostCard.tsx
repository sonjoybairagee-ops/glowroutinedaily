import Link from "next/link";
import PillarIcon from "@/components/PillarIcon";
import SaveButton from "@/components/SaveButton";
import type { PostMeta } from "@/lib/format";
import { chartPngPath, formatDate } from "@/lib/format";
import { SITE_URL, pillarBySlug } from "@/lib/site";

export default function PostCard({ post }: { post: PostMeta }) {
  const pillar = pillarBySlug(post.category);
  const chartPng = chartPngPath(post.chartImage);
  const pinParams = new URLSearchParams({
    url: `${SITE_URL}/blog/${post.slug}`,
    description: post.pinterestDescription ?? post.title,
  });
  if (chartPng) pinParams.set("media", `${SITE_URL}${chartPng}`);
  const pinterestHref = `https://pinterest.com/pin/create/button/?${pinParams.toString()}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-blush/40 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-rose/40 hover:shadow-md">
      {post.chartImage ? (
        <Link
          href={`/blog/${post.slug}`}
          aria-label={post.title}
          className="block overflow-hidden bg-cream/60"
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
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-sage-deep">
          {pillar ? (
            <>
              <PillarIcon slug={pillar.slug} className="h-3.5 w-3.5" />
              {pillar.name}
            </>
          ) : (
            post.category
          )}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink">
          <Link href={`/blog/${post.slug}`} className="transition group-hover:text-rose">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
          {post.description}
        </p>
        <div className="mt-4 border-t border-blush/25 pt-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-ink/50">{formatDate(post.date)}</span>
            <Link
              href={`/blog/${post.slug}`}
              className="font-semibold text-rose transition group-hover:translate-x-0.5"
            >
              Read →
            </Link>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <SaveButton slug={post.slug} compact />
            <a
              href={pinterestHref}
              target="_blank"
              rel="noopener noreferrer"
              data-event="pin_click"
              aria-label={`Save "${post.title}" to Pinterest`}
              className="inline-flex items-center gap-1 rounded-full border border-blush/50 bg-white px-2.5 py-1 text-xs font-medium text-ink/70 transition hover:border-rose/40 hover:text-rose"
            >
              Save to Pinterest
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
