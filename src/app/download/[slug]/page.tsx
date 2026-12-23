import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareActions from "@/components/ShareActions";
import EmailCapture from "@/components/EmailCapture";
import { chartPngPath } from "@/lib/format";
import { getAllPosts, getPost } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts()
    .filter((post) => Boolean(post.chartImage))
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `Free Chart Download — ${post.title}`,
    description: `Download the free printable routine chart for: ${post.title}.`,
    alternates: { canonical: `/download/${post.slug}` },
    // Download pages are for visitors, not search results.
    robots: { index: false, follow: true },
  };
}

/**
 * Honest chart download page.
 *
 * The PNG chart is the primary download and is always available. If
 * NEXT_PUBLIC_ADSTERRA_DIRECTLINK is configured it is shown as a secondary
 * link below the real download, clearly labelled — never disguised as the
 * main button.
 */
export default async function DownloadPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const directLink = process.env.NEXT_PUBLIC_ADSTERRA_DIRECTLINK;
  const chartPng = chartPngPath(post.chartImage);
  const mediaUrl = chartPng ? `${SITE_URL}${chartPng}` : undefined;

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-deep">
        Free printable chart
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink">
        {post.title}
      </h1>
      <p className="mx-auto mt-4 max-w-md text-ink/70">
        Your chart is below — save it, print it, or pin it. That&apos;s it, no
        sign-up and no tricks.
      </p>

      {post.chartImage ? (
        <figure className="mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.chartImage}
            alt={`${post.title} — free routine chart`}
            className="mx-auto w-full max-w-md rounded-3xl border border-blush/40 shadow-sm"
          />
        </figure>
      ) : null}

      <div className="no-print mt-8 flex flex-col items-center gap-4">
        {chartPng ? (
          <a
            href={chartPng}
            download
            className="rounded-full bg-rose px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose/90"
          >
            Download chart (PNG)
          </a>
        ) : directLink ? (
          <a
            href={directLink}
            rel="nofollow sponsored noopener"
            data-event="affiliate_click"
            className="rounded-full bg-rose px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose/90"
          >
            Download free chart
          </a>
        ) : null}
        {chartPng && directLink ? (
          <a
            href={directLink}
            rel="nofollow sponsored noopener"
            data-event="affiliate_click"
            data-event-label="partner_direct_link"
            className="text-sm font-medium text-ink/60 underline-offset-2 hover:text-rose hover:underline"
          >
            Or download from our partner site
          </a>
        ) : null}
        <ShareActions
          url={`${SITE_URL}/blog/${post.slug}`}
          title={post.title}
          description={post.pinterestDescription ?? post.description}
          mediaUrl={mediaUrl}
          showPrint
        />
      </div>

      {/* Optional lead-magnet form (renders nothing until
          NEXT_PUBLIC_NEWSLETTER_ENDPOINT is set). The chart download above is
          never gated behind it. */}
      <EmailCapture
        source={`download:${post.slug}`}
        compact
        className="no-print mt-10 text-left"
      />

      <p className="no-print mt-10 text-sm text-ink/60">
        New here? Read the full routine first:{" "}
        <Link href={`/blog/${post.slug}`} className="font-medium text-rose hover:underline">
          {post.title}
        </Link>
      </p>
      <p className="no-print mt-6 text-xs text-ink/45">
        {SITE_NAME} · General information only, not medical advice.
      </p>
    </div>
  );
}
