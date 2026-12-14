/**
 * Analytics event helpers.
 *
 * Umami and the Pinterest Tag are both optional: nothing loads and nothing
 * is sent unless the matching NEXT_PUBLIC_* env var is configured.
 */
export type AnalyticsEvent =
  | "pin_click"
  | "quiz_complete"
  | "checklist_done"
  | "affiliate_click";

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: Record<string, unknown>) => void;
    };
    pintrk?: (...args: unknown[]) => void;
  }
}

/** Fire a custom event to every analytics tag that is loaded. */
export function trackEvent(
  name: AnalyticsEvent,
  data?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  try {
    window.umami?.track(name, data);
  } catch {
    // Analytics must never break the UI.
  }
  try {
    if (typeof window.pintrk === "function") {
      window.pintrk("track", "custom", { event_name: name, ...data });
    }
  } catch {
    // Ignore tag errors.
  }
}
