"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { cafeAddress, established } from "@/data/botanica";
import { useOpenStatus } from "@/lib/openStatus";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Phones and portrait tablets get their own 3:5 crop of the photograph.
const PORTRAIT_QUERY = "(max-aspect-ratio: 3/4)";
const heroFilter = "sepia(0.6) contrast(1.05) saturate(0.8) brightness(0.72)";

export default function Hero() {
  const status = useOpenStatus();
  const layerRef = useRef<HTMLDivElement>(null);

  // Parallax: the media layer drifts at a third of scroll speed.
  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        // Past the hero there is nothing to move.
        if (layerRef.current && y < window.innerHeight * 1.2) {
          layerRef.current.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="relative isolate flex min-h-[calc(100svh-var(--nav-h)-5rem)] flex-col overflow-hidden border-b border-espresso/20">
      {/* The photograph is the largest thing painted, so it loads first. */}
      <div
        ref={layerRef}
        className="absolute inset-x-0 -top-[15%] -z-10 h-[130%] will-change-transform"
        style={{ filter: heroFilter }}
      >
        <picture>
          <source media={PORTRAIT_QUERY} type="image/avif" srcSet={`${basePath}/hero-portrait.avif`} />
          <source media={PORTRAIT_QUERY} type="image/webp" srcSet={`${basePath}/hero-portrait.webp`} />
          <source media={PORTRAIT_QUERY} srcSet={`${basePath}/hero-portrait.jpg`} />
          <source type="image/avif" srcSet={`${basePath}/hero.avif`} />
          <source type="image/webp" srcSet={`${basePath}/hero.webp`} />
          <img
            src={`${basePath}/hero.jpg`}
            alt="The counter at Cafe Botanica, early morning"
            width={1800}
            height={1200}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
      </div>

      {/* Warm linen wash */}
      <div className="absolute inset-0 -z-10 bg-linen/70" />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        {/* Top rule: draws in on load */}
        <div className="hero-rule flex flex-col items-center gap-1.5 border-b border-espresso/30 py-3 text-center font-mono text-eyebrow text-espresso sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6 sm:text-left">
          <span>
            Cafe Botanica<span className="sm:hidden"> est. {established}</span>
          </span>
          <span className="hidden sm:inline">Est. {established}</span>
          <span className="hidden md:inline">{cafeAddress}</span>
          <span
            className={`inline-flex items-center gap-2 transition-opacity duration-500 ${status ? "opacity-100" : "opacity-0"}`}
          >
            <span
              aria-hidden
              className={`inline-block h-1.5 w-1.5 ${status?.open ? "status-dot bg-espresso" : "border border-espresso"}`}
            />
            {status?.label ?? "Hours"}
          </span>
        </div>

        {/* Headline + newspaper column */}
        <div className="grid flex-1 grid-cols-1 content-center items-center gap-y-9 py-12 text-center md:grid-cols-12 md:gap-y-0 md:py-0 md:text-left">
          <h1
            className="hero-animate font-display text-h1 font-medium leading-[0.98] tracking-[-0.015em] text-espresso md:col-span-8"
            /* Legibility scrim behind display type over photo/video - not a decorative shadow */
            style={{ textShadow: "0 0 24px rgba(247,244,238,0.85), 0 0 10px rgba(247,244,238,0.95)" }}
          >
            Coffee, bread,
            <br />
            and a few
            <br />
            <span className="italic text-terracotta">green things.</span>
          </h1>

          <div className="mx-auto flex w-full max-w-sm flex-col md:col-span-4 md:mx-0 md:max-w-none md:self-end md:pb-16">
            <p className="hero-tagline border-t border-espresso/25 bg-linen/90 px-5 py-4 font-mono text-body leading-[1.8] text-espresso backdrop-blur-sm md:border-l-2 md:border-t-0 md:text-body-lg md:leading-[1.85]">
              An espresso bar and bakery on Greenhouse Row. We pull short shots,
              bake overnight, and steep what grows in the back.
            </p>
            <div className="hero-actions mt-3 grid grid-cols-[1.4fr_1fr] sm:grid-cols-2 md:grid-cols-[1.4fr_1fr] lg:grid-cols-2 gap-px border border-espresso bg-espresso font-mono text-eyebrow">
              <Link
                href="/menu"
                className="bg-espresso whitespace-nowrap px-2 py-3.5 text-center text-linen transition-colors duration-150 hover:bg-terracotta"
              >
                Read the menu
              </Link>
              <Link
                href="/contact"
                className="bg-linen/90 whitespace-nowrap px-2 py-3.5 text-center text-espresso transition-colors duration-150 hover:bg-linen"
              >
                Find us
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div aria-hidden className="flex justify-center pb-5 md:hidden">
          <span className="hero-cue block h-10 w-px bg-espresso/60" />
        </div>
      </div>
    </header>
  );
}
