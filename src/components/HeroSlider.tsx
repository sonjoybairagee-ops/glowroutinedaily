"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Slide {
  src: string;
  alt: string;
  label: string;
  href: string;
}

const SLIDES: Slide[] = [
  {
    src: "/hero/skincare-flatlay.jpg",
    alt: "Minimal skincare bottles, cream jar and eucalyptus leaves on warm linen",
    label: "🧴 Skincare Routine Order",
    href: "/category/skincare-routine",
  },
  {
    src: "/hero/korean-glass-skin.jpg",
    alt: "Woman applying hydrating serum for a calm Korean glass skin routine",
    label: "✨ Korean Glass Skin",
    href: "/category/korean-skincare",
  },
  {
    src: "/hero/hair-care-ritual.jpg",
    alt: "Healthy shiny hair with wooden brush, hair oil and jade roller",
    label: "💆‍♀️ Weekly Hair Care",
    href: "/category/hair-care",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, [paused]);

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  const current = SLIDES[index];

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-blush/50 bg-white shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured routine highlights"
    >
      <div className="relative aspect-[3/2] w-full">
        {SLIDES.map((slide, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/35 to-transparent" />
      </div>

      {/* Category pill caption */}
      <Link
        href={current.href}
        className="absolute bottom-3.5 left-3.5 rounded-full bg-cream/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur transition hover:bg-white"
      >
        {current.label} →
      </Link>

      {/* Prev / Next controls */}
      <div className="absolute right-3.5 bottom-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-sm font-semibold text-ink shadow-sm backdrop-blur transition hover:bg-white"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-sm font-semibold text-ink shadow-sm backdrop-blur transition hover:bg-white"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div
        className="absolute top-3.5 right-3.5 flex items-center gap-1.5 rounded-full bg-ink/25 px-2.5 py-1.5 backdrop-blur"
        role="tablist"
        aria-label="Choose a slide"
      >
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}: ${slide.label}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-5 bg-white" : "w-2 bg-white/60 hover:bg-white/85"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
