import type { ReactNode } from "react";

/**
 * Hand-drawn line icons for the six routine pillars.
 * Kept as inline SVG so they inherit the current colour and need no assets.
 */
const ICONS: Record<string, ReactNode> = {
  "skincare-routine": (
    <>
      <rect x="8" y="9" width="8" height="12" rx="2.5" />
      <path d="M10 9V6h4v3" />
      <path d="M9.5 3.5h5" />
      <path d="M12 12.5v1.5" />
    </>
  ),
  "korean-skincare": (
    <>
      <circle cx="12" cy="6.4" r="2.2" />
      <circle cx="17.3" cy="10.3" r="2.2" />
      <circle cx="15.3" cy="16.4" r="2.2" />
      <circle cx="8.7" cy="16.4" r="2.2" />
      <circle cx="6.7" cy="10.3" r="2.2" />
      <circle cx="12" cy="11.6" r="1.15" />
    </>
  ),
  "skin-concerns": (
    <>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.4v2.1M12 19.5v2.1M2.4 12h2.1M19.5 12h2.1" />
      <path d="M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5" />
    </>
  ),
  "hair-care": (
    <>
      <path d="M4.5 6.5h15A1.5 1.5 0 0 1 21 8v4H3V8a1.5 1.5 0 0 1 1.5-1.5Z" />
      <path d="M5.5 12v6.5M8.7 12v6.5M11.9 12v6.5M15.1 12v6.5M18.3 12v6.5" />
    </>
  ),
  "body-care-glow-up": (
    <>
      <path d="M3.2 11.5h17.6v3.2a5 5 0 0 1-5 5H8.2a5 5 0 0 1-5-5v-3.2Z" />
      <path d="M6.2 11.5V7a2.7 2.7 0 0 1 2.7-2.7c1.5 0 2.7 1.2 2.7 2.7" />
      <path d="M6 19.7v1.8M18 19.7v1.8" />
      <path d="M9.2 5.4h1.6" />
    </>
  ),
  "makeup-beauty": (
    <>
      <path d="M10.2 9V5.4c0-.3.2-.6.4-.8l2.3-1.6c.4-.3.9 0 .9.5V9" />
      <path d="M9 9h6.8" />
      <rect x="9" y="9" width="6.8" height="3.2" rx="0.8" />
      <rect x="8" y="12.2" width="8" height="7.8" rx="2" />
    </>
  ),
};

export default function PillarIcon({
  slug,
  className = "h-6 w-6",
}: {
  slug: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {ICONS[slug] ?? ICONS["korean-skincare"]}
    </svg>
  );
}
