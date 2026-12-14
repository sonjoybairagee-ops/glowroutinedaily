import type { Metadata } from "next";
import Link from "next/link";
import PillarIcon from "@/components/PillarIcon";
import { PILLARS, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_NAME} — simple skincare and hair care routines with charts you can save, pin and print.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${SITE_NAME}`,
    description: `About ${SITE_NAME} — simple skincare and hair care routines with charts you can save, pin and print.`,
    url: "/about",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        About {SITE_NAME}
      </h1>
      <div className="prose mt-6">
        <p>
          Skincare advice online is confusing: 12-step routines, a new
          &quot;miracle&quot; ingredient every week, and nobody telling you
          what order anything goes in. {SITE_NAME} exists to make it simple.
        </p>
        <p>
          Every routine here comes with a clear chart — the steps, in the
          correct order, for your skin or hair type. Pin it on Pinterest,
          print it for your mirror, or download the free chart and follow
          along without thinking.
        </p>
        <h2>What we cover</h2>
        <ul>
          {PILLARS.map((pillar) => (
            <li key={pillar.slug}>
              <PillarIcon
                slug={pillar.slug}
                className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-sage-deep"
              />
              <Link href={`/category/${pillar.slug}`}>{pillar.name}</Link>{" "}
              — {pillar.description}
            </li>
          ))}
        </ul>
        <h2>Our promise</h2>
        <ul>
          <li>No fake before/after photos, ever.</li>
          <li>No &quot;fair in 7 days&quot; or miracle claims.</li>
          <li>Gentle, realistic routines you can actually stick to.</li>
          <li>Honest notes on what a product can and cannot do.</li>
        </ul>
        <p>
          We are not doctors and this site is not medical advice — it is
          general information to help you build a calm, consistent routine.
          For persistent skin or scalp problems, please see a dermatologist.
        </p>
        <p>
          Start with our most-loved guide:{" "}
          <Link href="/blog/skincare-routine-order">
            Skincare Routine Order: The Correct Steps
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
