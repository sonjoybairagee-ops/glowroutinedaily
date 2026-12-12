import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p aria-hidden className="text-5xl">🌸</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">
        This page wandered off
      </h1>
      <p className="mt-3 text-ink/70">
        The routine you are looking for may have moved. Try the full list
        instead.
      </p>
      <Link
        href="/blog"
        className="mt-6 inline-block rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose/90"
      >
        Browse all routines
      </Link>
    </div>
  );
}
