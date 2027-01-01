"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useOpenStatus } from "@/lib/openStatus";
import Leaves from "./Leaves";
import StillButton from "./StillButton";
import { startHero } from "./heroScene";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const set = (ext: string) => `${basePath}/hero-720.${ext} 720w, ${basePath}/hero-1000.${ext} 1000w, ${basePath}/hero-1400.${ext} 1400w`;
const SIZES = "(max-width: 767px) 80vw, (min-aspect-ratio: 4/3) 44vw, 62vw";

export default function Hero() {
  const status = useOpenStatus();
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(
    () => (canvas.current && photo.current ? startHero(canvas.current, photo.current, `${basePath}/hero-leaves.webp`) : undefined),
    []
  );

  return (
    <header className="hero">
      <div className="hero-words">
        <Leaves />
        <h1 className="font-display font-medium tracking-[-0.02em]">
          Coffee, bread,
          <br />
          and a few
          <br />
          green things.
        </h1>
        <p className="hero-lede">
          An espresso bar and bakery on Greenhouse Row. We pull short shots, bake overnight, and steep what grows in the
          back.
        </p>
        <div className="hero-actions">
          <Link href="/menu" className="bg-espresso text-linen hover:bg-terracotta-deep">
            Read the menu
          </Link>
          <Link href="/contact" className="hover:bg-espresso hover:text-linen">
            Find us
          </Link>
          <p className={status ? "opacity-100" : "opacity-0"}>
            <span aria-hidden className={`inline-block h-2 w-2 ${status?.open ? "bg-terracotta" : "border border-espresso"}`} />
            {status?.label ?? "Hours"}
          </p>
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
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <canvas ref={canvas} aria-hidden />
        </div>
        <StillButton className="hero-still" />
      </div>
    </header>
  );
}
