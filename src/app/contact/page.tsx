import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_NAME} — routine requests, corrections and feedback.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${SITE_NAME}`,
    description: `Contact ${SITE_NAME} — routine requests, corrections and feedback.`,
    url: "/contact",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE_NAME}`,
    description: `Contact ${SITE_NAME} — routine requests, corrections and feedback.`,
    images: ["/og-default.png"],
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        Contact us 💌
      </h1>
      <div className="prose mt-6">
        <p>
          Want a routine chart for a skin or hair type we haven&apos;t covered
          yet? Spotted a mistake? We read everything.
        </p>
        <p>
          Email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will
          get back to you as soon as we can.
        </p>
        <p>
          Please note: we can&apos;t give personal medical advice by email.
          For persistent skin or scalp problems, a dermatologist is the right
          person to talk to — see our{" "}
          <Link href="/disclaimer">disclaimer</Link>.
        </p>
      </div>
    </div>
  );
}
