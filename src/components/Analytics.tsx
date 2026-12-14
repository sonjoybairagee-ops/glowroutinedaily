"use client";

import { useEffect } from "react";
import Script from "next/script";
import { trackEvent } from "@/lib/track";

const UMAMI_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const UMAMI_SRC =
  process.env.NEXT_PUBLIC_UMAMI_SRC || "https://cloud.umami.is/script.js";
const PINTEREST_TAG_ID = process.env.NEXT_PUBLIC_PINTEREST_TAG_ID;

/**
 * Privacy-friendly analytics + Pinterest Tag.
 *
 * Both are opt-in through env vars — with no IDs set this component renders
 * no scripts and makes no network requests. Clicks on elements carrying a
 * `data-event` attribute (e.g. `data-event="pin_click"`) are tracked through
 * one delegated listener, so server components can tag links without
 * becoming client components.
 */
export function Analytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const el = target?.closest?.("[data-event]") as HTMLElement | null;
      const name = el?.dataset.event;
      if (!name) return;
      trackEvent(name as Parameters<typeof trackEvent>[0], {
        path: window.location.pathname,
        ...(el?.dataset.eventLabel ? { label: el.dataset.eventLabel } : {}),
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {UMAMI_ID ? (
        <Script
          src={UMAMI_SRC}
          strategy="afterInteractive"
          data-website-id={UMAMI_ID}
        />
      ) : null}
      {PINTEREST_TAG_ID ? (
        <Script id="pinterest-tag" strategy="afterInteractive">
          {`!function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[],n.version="3.0";var t=document.createElement("script");t.async=!0,t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");pintrk('load', '${PINTEREST_TAG_ID}');pintrk('page');`}
        </Script>
      ) : null}
    </>
  );
}
