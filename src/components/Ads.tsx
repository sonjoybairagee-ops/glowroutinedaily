import { useId } from "react";
import Script from "next/script";

/**
 * Ad placeholders. Everything renders NOTHING until the matching env var
 * is set, so the site is clean (and AdSense-review safe) before approval.
 *
 * TODO(sonjoy):
 *  1. After AdSense approval, set NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXX
 *     in .env.local and in the Netlify / Cloudflare Pages env settings.
 *  2. Create ad units in AdSense and pass their slot IDs to <AdSlot slot="..." />.
 *  3. For Adsterra, set NEXT_PUBLIC_ADSTERRA_SOCIAL_BAR_SRC to the Social Bar
 *     script URL from the Adsterra dashboard. Keep Adsterra formats that do
 *     not risk the AdSense account (no popunders on AdSense pages).
 */

const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID;
const ADSTERRA_SOCIAL_BAR_SRC =
  process.env.NEXT_PUBLIC_ADSTERRA_SOCIAL_BAR_SRC;

/** Loads the AdSense library once, site-wide. Place in the root layout. */
export function AdSenseScript() {
  if (!ADSENSE_ID) return null;
  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}

/** Loads the Adsterra Social Bar. Place in the root layout. */
export function AdsterraSocialBar() {
  if (!ADSTERRA_SOCIAL_BAR_SRC) return null;
  return (
    <Script src={ADSTERRA_SOCIAL_BAR_SRC} strategy="afterInteractive" />
  );
}

/**
 * In-article AdSense slot. Usable inside MDX posts as <AdSlot slot="1234567890" />.
 * Renders nothing until NEXT_PUBLIC_ADSENSE_ID is set.
 */
export function AdSlot({ slot }: { slot?: string }) {
  const uid = useId();
  if (!ADSENSE_ID) return null;
  return (
    <div className="my-8 text-center" aria-label="Advertisement">
      <ins
        className="adsbygoogle block"
        data-ad-client={ADSENSE_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <Script id={`adsbygoogle-${slot ?? uid}`} strategy="afterInteractive">
        {`(adsbygoogle = window.adsbygoogle || []).push({});`}
      </Script>
    </div>
  );
}
