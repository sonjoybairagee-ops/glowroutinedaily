"use client";

import { useId, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

type Status = "idle" | "sending" | "success" | "error";

/**
 * Lead-magnet email capture ("5 free printable starter charts").
 *
 * The form only renders when NEXT_PUBLIC_NEWSLETTER_ENDPOINT is configured,
 * so an unconfigured build has no broken form and no hard-coded provider
 * keys. The endpoint receives JSON: { email, source }.
 */
export default function EmailCapture({
  source,
  className = "",
  compact = false,
}: {
  source: string;
  className?: string;
  compact?: boolean;
}) {
  if (!ENDPOINT) return null;
  return (
    <EmailCaptureForm
      endpoint={ENDPOINT}
      source={source}
      className={className}
      compact={compact}
    />
  );
}

function EmailCaptureForm({
  endpoint,
  source,
  className,
  compact,
}: {
  endpoint: string;
  source: string;
  className: string;
  compact: boolean;
}) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    // Honeypot: bots fill hidden fields, humans never see them.
    if (company) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, source }),
      });
      if (!response.ok) throw new Error(`Signup failed: ${response.status}`);
      setEmail("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section
        aria-live="polite"
        className={`rounded-3xl border border-sage/50 bg-sage/15 px-5 py-6 ${className}`}
      >
        <h2 className="font-display text-lg font-semibold text-ink">
          Check your inbox
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-ink/75">
          Your 5 free printable starter charts are on the way. If they do not
          arrive in a few minutes, check your spam folder.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby={`${inputId}-heading`}
      className={`rounded-3xl border border-blush/50 bg-blush/20 ${
        compact ? "px-5 py-5" : "px-5 py-6 sm:px-7"
      } ${className}`}
    >
      <h2
        id={`${inputId}-heading`}
        className={`font-display font-semibold text-ink ${
          compact ? "text-lg" : "text-xl sm:text-2xl"
        }`}
      >
        5 free printable starter charts
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/75">
        Cleanser-to-SPF order, a beginner routine, oily and dry quick charts, and
        a weekly hair-care plan — sent once, no spam.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-col gap-2 sm:flex-row"
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-full border border-blush/70 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20 sm:max-w-xs"
        />
        <input
          type="text"
          name="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-rose px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send me the charts"}
        </button>
      </form>

      {status === "error" ? (
        <p role="alert" className="mt-3 text-sm text-rose">
          That did not go through. Please try again, or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      ) : null}

      <p className="mt-2.5 text-xs text-ink/55">
        One email with the charts. Unsubscribe anytime.
      </p>
    </section>
  );
}
