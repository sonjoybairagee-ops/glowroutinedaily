import type { Metadata } from "next";
import ChecklistPicker from "@/components/ChecklistPicker";
import { getAllPosts } from "@/lib/posts";
import { getRoutineSteps } from "@/lib/routine-steps";
import { SITE_NAME } from "@/lib/site";

const TITLE = "Daily Skincare & Hair Care Checklist";
const DESCRIPTION =
  "Pick any routine chart and tick off today's steps — your streak is saved on this device. A simple daily skincare and hair care checklist.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/checklist" },
  openGraph: {
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/checklist",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
};

export default function ChecklistPage() {
  const routines = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    category: post.category,
    steps: getRoutineSteps(post.category, post.content),
  }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-deep">
        Daily habit tracker
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
        Your daily routine checklist
      </h1>
      <p className="mt-3 max-w-2xl text-ink/70">
        Choose a routine, tick the steps you finished today, and build a
        streak. Everything is stored in your browser — no sign-up, no account.
      </p>

      <div className="mt-6">
        <ChecklistPicker routines={routines} />
      </div>
    </div>
  );
}
