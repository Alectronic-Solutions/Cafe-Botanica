"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cafeAddress, cafeName, hours, menu } from "@/data/botanica";
import { span } from "@/lib/clock";
import Photo from "./Photo";
import { startPrinter } from "./printer";

/*
  The signature of the site: the menu comes out of a till printer as you scroll.
  The paper is ordinary page content and the printer is pinned to the bottom of
  the screen, so scrolling is what prints it. printer.ts only bends the paper
  where it leaves the slot and where it rolls over the top. With no script, or
  with reduced motion, the paper is flat and everything still works.
*/
const PHOTOS: Record<string, { src: string; alt: string; width: number; height: number }> = {
  Morning: { src: "/photos/gallery-espresso.jpg", alt: "Espresso pouring into a small glass at the bar", width: 900, height: 1184 },
  Midday: { src: "/photos/gallery-table.jpg", alt: "A cup of coffee on a dark table", width: 900, height: 600 },
  Bakery: { src: "/photos/gallery-pie.jpg", alt: "Apple crumble pie with one slice gone", width: 900, height: 600 },
  Botanicals: { src: "/photos/gallery-east-wall.jpg", alt: "Broad green leaves in front of the east wall", width: 900, height: 1260 },
};

/* The photograph printed under each heading, cut into strips so that it bends with the paper. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const DRAWINGS: Record<string, string> = { Morning: "cup", Midday: "tartine", Bakery: "loaf", Botanicals: "sprig" };
const STRIPS = [0, 1, 2, 3];

const everything = menu.flatMap((c) => c.items);
const oneOfEach = everything.reduce((sum, i) => sum + i.price, 0);

export default function Ticket() {
  const root = useRef<HTMLElement>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const chosen = everything.filter((i) => picked.includes(i.name));
  const total = chosen.reduce((sum, i) => sum + i.price, 0);

  useEffect(() => (root.current ? startPrinter(root.current) : undefined), []);

  const toggle = (name: string) =>
    setPicked((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));

  return (
    <section ref={root} aria-labelledby="ticket-heading" className="till">
      <div className="till-back" aria-hidden />
      <div className="till-columns">
        <div className="till-part">
          <div className="till-aside">
            <h2 id="ticket-heading" className="font-display text-display font-light leading-[0.95] tracking-[-0.02em]">
              Scroll, and the menu prints.
            </h2>
            <p className="mt-6 max-w-[34ch] font-mono text-body leading-[1.8] text-linen/85">
              Tap anything that sounds good. The till adds it up, and you read it out at the counter.
            </p>
          </div>
          <div className="till-paper">
            <div className="till-row till-head" data-paper>
              <p className="font-display text-[2rem] leading-none tracking-[-0.01em]">{cafeName}</p>
              <p className="mt-2 text-caption">{cafeAddress}</p>
            </div>
          </div>
        </div>

        {menu.map((cat) => {
          const photo = PHOTOS[cat.name];
          return (
            <div className="till-part" key={cat.name}>
              <div className="till-aside">
                <div className="till-photo">
                  <Photo {...photo} sizes="(max-width: 899px) 1px, 34vw" className="film-frame h-full w-full object-cover" />
                </div>
                <p className="mt-5 max-w-[34ch] font-mono text-body leading-[1.8] text-linen/85">{cat.note}</p>
              </div>
              <div className="till-paper">
                <h3 className="till-row till-cat" data-paper>{cat.name}</h3>
                <div className="till-drawing" aria-hidden>
                  {STRIPS.map((n) => (
                    <div key={n} className="till-row" data-paper>
                      <div
                        className="till-ink"
                        style={{ backgroundImage: `url(${basePath}/till/${DRAWINGS[cat.name]}.png)`, backgroundPositionY: `${(n * 100) / 3}%` }}
                      />
                    </div>
                  ))}
                </div>
                <ul>
                  {cat.items.map((item) => {
                    const on = picked.includes(item.name);
                    return (
                      <li key={item.name} className="till-row" data-paper>
                        <button type="button" aria-pressed={on} onClick={() => toggle(item.name)} className="till-item">
                          <span className="till-line">
                            <span className="till-name">{item.name}</span>
                            <span className="tabular-nums">${item.price}</span>
                          </span>
                          <span className="till-text">{item.description}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}

        <div className="till-part">
          <div className="till-aside">
            <p className="font-display text-h2 font-light leading-[1.02] tracking-[-0.01em]">
              Order at the counter. Sit anywhere.
            </p>
          </div>
          <div className="till-paper">
            <div className="till-row till-sum" data-paper>
              <p className="till-line font-bold">
                <span>{chosen.length ? "Yours" : "One of everything"}</span>
                <span className="tabular-nums">${chosen.length ? total : oneOfEach}</span>
              </p>
              <p className="till-text">
                {chosen.length
                  ? `${chosen.map((i) => i.name).join(", ")}. Read it out at the counter. We don't take orders on this page.`
                  : "Nobody has done it yet. Prices are before tax."}
              </p>
            </div>
            <h3 className="till-row till-cat" data-paper>Hours</h3>
            <dl>
              {hours.schedule.map((d) => (
                <div key={d.day} className="till-row till-hours" data-paper>
                  <dt>{d.day}</dt>
                  <dd className="tabular-nums">{d.open && d.close ? span(d.open, d.close) : "Closed"}</dd>
                </div>
              ))}
            </dl>
            <div className="till-row till-tear" data-paper>
              <p className="till-text">{hours.note}</p>
              <p className="mt-4">
                <Link href="/contact" className="underline underline-offset-4 hover:text-terracotta-deep">
                  How to find us
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="till-printer" data-printer>
        <div className="till-lip" aria-hidden />
        <div className="till-front">
          <p role="status" className="till-total">
            <span>{chosen.length ? `${chosen.length} ${chosen.length === 1 ? "thing" : "things"}` : "Nothing picked yet"}</span>
            <span className="tabular-nums">${total}</span>
          </p>
          {chosen.length ? (
            <button type="button" className="till-clear" onClick={() => setPicked([])}>
              Clear
            </button>
          ) : (
            <Link href="/menu" className="till-clear">
              Full menu
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
