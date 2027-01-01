"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Leaves from "./Leaves";
import { startHero } from "./heroScene";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const set = (ext: string) => `${basePath}/hero-720.${ext} 720w, ${basePath}/hero-1000.${ext} 1000w, ${basePath}/hero-1400.${ext} 1400w`;
const SIZES = "(max-width: 767px) 80vw, (min-aspect-ratio: 4/3) 44vw, 62vw";

/** Under the film: what grows in the glasshouse out back, and the living photograph of it. */
export default function Greenhouse() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(
    () => (canvas.current && photo.current ? startHero(canvas.current, photo.current, `${basePath}/hero-leaves.webp`) : undefined),
    []
  );

  return (
    <section className="hero" aria-labelledby="greenhouse-heading">
      <div className="hero-words">
        <Leaves />
        <h2 id="greenhouse-heading" className="font-display font-medium tracking-[-0.02em]">
          The green things
          <br />
          grow out back.
        </h2>
        <p className="hero-lede">
          There is a glasshouse behind the counter. Nettle, chamomile, mint and lemon verbena go from the bench to the
          pot, and the peace lily takes the good light.
        </p>
        <div className="hero-actions">
          <Link href="/about" className="hover:bg-espresso hover:text-linen">
            See where it comes from
          </Link>
        </div>
      </div>

      <div className="hero-photo">
        <div className="hero-plate">
          <picture>
            <source type="image/avif" srcSet={set("avif")} sizes={SIZES} />
            <source type="image/webp" srcSet={set("webp")} sizes={SIZES} />
            <img
              ref={photo}
              src={`${basePath}/hero.jpg`}
              alt="Black coffee in a white china cup, in hard sunlight under the leaves of a peace lily"
              width={1400}
              height={2100}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <canvas ref={canvas} aria-hidden />
        </div>
      </div>
    </section>
  );
}
