import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const DESCRIPTION = `Disclaimer for ${SITE_NAME}: general skincare and hair care information, not medical advice.`;

export const metadata: Metadata = {
  title: "Disclaimer",
  description: DESCRIPTION,
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    title: `Disclaimer | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/disclaimer",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Disclaimer | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ["/og-default.png"],
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        Disclaimer
      </h1>
      <div className="prose mt-6">
        <h2>General information, not medical advice</h2>
        <p>
          The content on {SITE_NAME} is general information about skincare
          and hair care routines. It is not medical advice and is not a
          substitute for professional diagnosis or treatment. Everyone&apos;s
          skin and hair are different, and a routine that works for one person
          may irritate another.
        </p>
        <ul>
          <li>Always patch test new products before full use.</li>
          <li>Introduce one new active ingredient at a time.</li>
          <li>
            Stop using a product if you notice burning, swelling, a rash or
            worsening breakouts.
          </li>
          <li>
            See a dermatologist for persistent acne, eczema, hair loss, scalp
            problems, changing moles or any condition that worries you.
          </li>
        </ul>
        <p>
          We do not claim that any routine or product will cure, treat or
          prevent any disease or condition, and we never publish fake
          before/after results. Illustrative images are labelled as such and
          do not show real customer results.
        </p>
        <h2>Affiliate disclosure</h2>
        <p>
          Some links on this site are affiliate links. If you purchase through
          them, we may earn a small commission at no additional cost to you.
          This helps keep the free charts free. We only mention product types
          that fit the routine being explained, and a commission never changes
          what we write about how a product should be used.
        </p>
        <h2>Advertising disclosure</h2>
        <p>
          This site displays advertising (for example Google AdSense and
          Adsterra). Ad content is provided by those networks and does not
          represent an endorsement by {SITE_NAME}.
        </p>
        <h2>Contact</h2>
        <p>
          Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </div>
  );
}
