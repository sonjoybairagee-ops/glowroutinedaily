"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";

interface ChartLightboxProps {
  /** Usually the SVG chart — crisp at every zoom level. */
  src: string;
  /** Raster chart used for downloads / printing. */
  downloadSrc?: string;
  alt: string;
  title: string;
  slug: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default function ChartLightbox({
  src,
  downloadSrc,
  alt,
  title,
  slug,
}: ChartLightboxProps) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setOpen(false);
    setZoomed(false);
  }, []);

  // Esc closes, Tab is trapped inside the dialog, and the page behind it
  // cannot scroll while the chart is open.
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled"));
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, close]);

  function handlePrint() {
    const printable = downloadSrc ?? src;
    const absoluteUrl = new URL(printable, window.location.href).href;
    const safeTitle = escapeHtml(title);
    const printWindow = window.open("", "_blank", "width=900,height=1100");

    if (!printWindow) {
      window.print();
      return;
    }

    printWindow.document.write(
      `<!doctype html><html><head><meta charset="utf-8"><title>${safeTitle}</title>` +
        `<style>@page{margin:12mm}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#fff}` +
        `img{max-width:100%;max-height:100vh;height:auto}</style></head>` +
        `<body><img src="${absoluteUrl}" alt="${safeTitle}" onload="window.focus();window.print();"></body></html>`,
    );
    printWindow.document.close();
  }

  return (
    <figure className="mt-8">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open the full-size chart: ${title}`}
        onClick={() => setOpen(true)}
        className="group relative mx-auto block w-full max-w-md cursor-zoom-in rounded-3xl border border-blush/40 bg-white shadow-sm transition hover:border-rose/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-rose/40"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={1000}
          height={1500}
          className="w-full rounded-3xl"
        />
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-ink/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur transition group-hover:bg-ink/75">
          Tap to zoom
        </span>
      </button>
      <figcaption className="no-print mt-3 text-center text-sm text-ink/60">
        Pin this chart, or{" "}
        <Link
          href={`/download/${slug}`}
          className="font-medium text-rose hover:underline"
        >
          download the free printable chart
        </Link>
        .
      </figcaption>

      {open && mounted
        ? createPortal(
            <div
              role="presentation"
              onClick={(event) => {
                if (event.target === event.currentTarget) close();
              }}
              className="fixed inset-0 z-[100] flex bg-ink/80 p-2 backdrop-blur-sm sm:p-6"
            >
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="mx-auto flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-cream shadow-2xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blush/40 bg-white px-3 py-3 sm:px-4">
                  <h2
                    id={titleId}
                    className="pr-2 font-display text-sm font-semibold text-ink sm:text-base"
                  >
                    {title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      aria-pressed={zoomed}
                      onClick={() => setZoomed((prev) => !prev)}
                      className="rounded-full border border-blush bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-blush/20"
                    >
                      {zoomed ? "Fit to screen" : "Zoom in"}
                    </button>
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="rounded-full border border-blush bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-blush/20"
                    >
                      Print
                    </button>
                    {downloadSrc ? (
                      <a
                        href={downloadSrc}
                        download
                        className="rounded-full bg-rose px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose/90"
                      >
                        Download PNG
                      </a>
                    ) : null}
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={close}
                      aria-label="Close chart"
                      className="rounded-full border border-blush bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-blush/20"
                    >
                      Close
                    </button>
                  </div>
                </div>

                <div
                  onClick={(event) => {
                    if (event.target === event.currentTarget) close();
                  }}
                  className={`flex-1 bg-white ${
                    zoomed ? "overflow-auto" : "overflow-hidden"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt}
                    className={
                      zoomed
                        ? "mx-auto w-[180%] max-w-none sm:w-[130%]"
                        : "mx-auto h-full max-h-full w-auto max-w-full object-contain"
                    }
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </figure>
  );
}
