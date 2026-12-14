import type { Metadata } from "next";
import SavedRoutines from "@/components/SavedRoutines";
import { getAllPosts } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";

const TITLE = "Saved Routines";
const DESCRIPTION =
  "The skincare and hair care routines you saved on this device, in one place.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/saved" },
  // The list lives in localStorage, so there is nothing useful for crawlers.
  robots: { index: false, follow: true },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/saved",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
};

export default function SavedPage() {
  const posts = getAllPosts().map(({ content: _content, ...meta }) => meta);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-deep">
        Your collection
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
        Saved routines
      </h1>
      <p className="mt-3 max-w-2xl text-ink/70">
        Everything you saved with the heart button. Saved routines stay on this
        device only — nothing leaves your browser.
      </p>

      <SavedRoutines posts={posts} />
    </div>
  );
}
