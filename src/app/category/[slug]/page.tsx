import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getPostsByCategory } from "@/lib/posts";
import { PILLARS, pillarBySlug } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = pillarBySlug(slug);
  if (!pillar) return {};
  return {
    title: pillar.name,
    description: pillar.description,
    alternates: { canonical: `/category/${pillar.slug}` },
    openGraph: {
      title: pillar.name,
      description: pillar.description,
      url: `/category/${pillar.slug}`,
      images: [{ url: "/og-default.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: pillar.name,
      description: pillar.description,
      images: ["/og-default.png"],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = pillarBySlug(slug);
  if (!pillar) notFound();

  const posts = getPostsByCategory(slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
        <Link href="/" className="hover:text-rose">Home</Link>
        {" / "}
        <Link href="/blog" className="hover:text-rose">Routines</Link>
        {" / "}
        <span className="text-ink/85">{pillar.name}</span>
      </nav>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span aria-hidden className="text-4xl">{pillar.emoji}</span>
        <span className="rounded-full bg-blush/25 px-3 py-1 text-xs font-semibold text-ink/80">
          {posts.length} {posts.length === 1 ? "routine" : "routines"}
        </span>
      </div>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
        {pillar.name}
      </h1>
      <p className="mt-3 max-w-2xl text-ink/70">{pillar.description}</p>

      {posts.length ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-3xl border border-dashed border-blush bg-white/60 px-6 py-10 text-center text-ink/70">
          Routines for this category are coming soon. 🌸
        </p>
      )}
    </div>
  );
}
