import type { Metadata } from "next";
import RoutineQuiz from "@/components/RoutineQuiz";
import { getAllPosts } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Routine Finder Quiz",
  description: `Answer 3 quick questions to find the best skincare, Korean skincare, hair care or body care routine chart for you on ${SITE_NAME}.`,
  alternates: { canonical: "/quiz" },
  openGraph: {
    title: `Routine Finder Quiz | ${SITE_NAME}`,
    description:
      "Answer 3 quick questions to get matched with your ideal skincare or hair care routine chart.",
    url: "/quiz",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
};

export default function QuizPage() {
  const posts = getAllPosts().map(({ content: _content, ...meta }) => meta);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-deep">
        30-Second Finder
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
        Find your routine ✨
      </h1>
      <p className="mt-3 max-w-2xl text-ink/70">
        Not sure where to start? Answer three quick questions and we&apos;ll
        match you with the right routine chart.
      </p>

      <RoutineQuiz posts={posts} />
    </div>
  );
}
