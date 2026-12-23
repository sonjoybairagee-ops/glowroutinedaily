import type { Metadata } from "next";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

const DESCRIPTION = `Privacy policy for ${SITE_NAME}: cookies, analytics, advertising and your choices.`;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: "/privacy",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: ["/og-default.png"],
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="prose mt-6">
        <p>
          This privacy policy explains how {SITE_NAME} ({SITE_URL}) collects
          and uses information when you visit this website.
        </p>
        <h2>Information we collect</h2>
        <p>
          We do not ask you to create an account. Like most websites, our
          hosting and analytics tools may automatically collect standard log
          data such as your IP address, browser type, pages visited and time
          spent, in aggregated form, to understand which routines readers
          find helpful.
        </p>
        <h2>Cookies and advertising</h2>
        <p>
          We may use cookies and similar technologies for analytics and
          advertising. Third-party advertising partners, including Google
          AdSense and Adsterra, may use cookies to serve ads based on your
          visits to this and other websites. You can opt out of personalized
          Google advertising in your Google Ads Settings, and control cookies
          in your browser settings at any time.
        </p>
        <h2>Affiliate links</h2>
        <p>
          Some pages contain affiliate links (for example to Amazon). If you
          buy through those links we may earn a small commission at no extra
          cost to you. Affiliate partners may use cookies to track referrals.
        </p>
        <h2>Third-party links</h2>
        <p>
          This site links to external websites such as Pinterest and product
          pages. We are not responsible for the privacy practices of those
          sites; please review their policies.
        </p>
        <h2>Children&apos;s privacy</h2>
        <p>
          This website is intended for a general adult audience and does not
          knowingly collect personal information from children.
        </p>
        <h2>Your choices</h2>
        <p>
          You can disable cookies in your browser, use private browsing, or
          contact us to ask about data connected to your visit.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <p>
          <em>Last updated: December 2026. We may update this policy as the
          site grows; changes will be posted on this page.</em>
        </p>
      </div>
    </div>
  );
}
