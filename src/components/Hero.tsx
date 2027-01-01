"use client";

import Link from "next/link";
import { useOpenStatus } from "@/lib/openStatus";
import HeroVideo from "./HeroVideo";
import StillButton from "./StillButton";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const film = (name: string) => `${basePath}/film/${name}`;

/** The first screen: two shots being pulled, with the words on the dark beside them. */
export default function Hero() {
  const status = useOpenStatus();
  return (
    <header className="opening">
      <div className="opening-film">
        <picture>
          <source media="(max-width: 767px)" type="image/avif" srcSet={film("hero-phone.avif")} />
          <source type="image/avif" srcSet={film("hero-1080.avif")} />
          <img src={film("hero-1080.jpg")} alt="" width={1080} height={1350} fetchPriority="high" decoding="async" />
        </picture>
        <HeroVideo src={film("hero")} />
      </div>
      <div className="opening-words">
        <h1 className="font-display font-medium tracking-[-0.02em]">
          Coffee, bread,
          <br />
          and a few
          <br />
          green things.
        </h1>
        <div className="opening-side">
          <p className="hero-lede">An espresso bar and bakery on Greenhouse Row. We pull short shots and bake overnight.</p>
          <div className="hero-actions">
            <Link href="/menu" className="bg-linen text-espresso hover:bg-terracotta-deep hover:text-linen">
              Read the menu
            </Link>
            <Link href="/contact" className="hover:bg-linen hover:text-espresso">
              Find us
            </Link>
            <p className={status ? "opacity-100" : "opacity-0"}>
              <span aria-hidden className={`inline-block h-2 w-2 ${status?.open ? "bg-linen" : "border border-linen"}`} />
              {status?.label ?? "Hours"}
            </p>
          </div>
        </div>
      </div>
      <StillButton className="opening-still" />
    </header>
  );
}
