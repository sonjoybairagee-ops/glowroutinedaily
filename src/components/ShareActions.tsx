"use client";

import { useState } from "react";

interface ShareActionsProps {
  url: string;
  title: string;
  description?: string;
  mediaUrl?: string;
  showPrint?: boolean;
}

export default function ShareActions({
  url,
  title,
  description,
  mediaUrl,
  showPrint = false,
}: ShareActionsProps) {
  const [copied, setCopied] = useState(false);

  const pinParams = new URLSearchParams({
    url,
    description: description ?? title,
  });
  if (mediaUrl) {
    pinParams.set("media", mediaUrl);
  }
  const pinterestHref = `https://pinterest.com/pin/create/button/?${pinParams.toString()}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="no-print flex flex-wrap items-center justify-center gap-2.5">
      <a
        href={pinterestHref}
        target="_blank"
        rel="noopener noreferrer"
        data-event="pin_click"
        className="rounded-full border border-blush bg-white px-4 py-2 text-xs font-semibold text-ink transition hover:bg-blush/20"
      >
        Pin on Pinterest
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded-full border border-blush bg-white px-4 py-2 text-xs font-semibold text-ink transition hover:bg-blush/20"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
      {showPrint ? (
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full border border-blush bg-white px-4 py-2 text-xs font-semibold text-ink transition hover:bg-blush/20"
        >
          Print chart
        </button>
      ) : null}
    </div>
  );
}
