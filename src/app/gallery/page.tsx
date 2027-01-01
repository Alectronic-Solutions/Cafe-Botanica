import type { Metadata } from "next";
import Leaves from "@/components/Leaves";
import FilmGallery, { type FilmFrame } from "@/components/FilmGallery";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/gallery` },
  title: "Gallery",
  description:
    "Photographs from Cafe Botanica: the counter, the room, the light.",
};

const frames: FilmFrame[] = [
  { src: "/photos/gallery-counter.jpg", alt: "A steel espresso machine and stacked cups along the counter", caption: "The counter, early morning", span: 4, width: 900, height: 1348 },
  { src: "/photos/gallery-espresso.jpg", alt: "Two shots of espresso pouring into glasses", caption: "Espresso, pulled short", span: 4, width: 900, height: 1184 },
  { src: "/photos/gallery-back-window.jpg", alt: "Two pendant lamps over a wooden table beside a tall window", caption: "The back window, February", span: 4, width: 900, height: 1350 },
  { src: "/photos/gallery-table.jpg", alt: "A latte beside a card that reads Thanks", caption: "Table two, before service", span: 8, width: 900, height: 600 },
  { src: "/photos/gallery-east-wall.jpg", alt: "A brick wall and a pale sofa behind broad green leaves", caption: "East wall, summer light", span: 4, width: 900, height: 1260 },
  { src: "/photos/gallery-pie.jpg", alt: "Apple crumble pie on a dark table with one slice gone", caption: "Apple crumble pie, 6:45 am", span: 4, width: 900, height: 600 },
  { src: "/photos/gallery-rush.jpg", alt: "Two baristas working behind a long steel counter", caption: "Morning rush, Thursday", span: 8, width: 900, height: 537 },
  { src: "/photos/gallery-closing.jpg", alt: "Low sun across empty tables and a checkered floor", caption: "Closing time, Saturday", span: 6, width: 790, height: 600 },
  { src: "/photos/gallery-farm.jpg", alt: "Rows of lettuce under a curved farm roof", caption: "The farm in Decatur, October", span: 6, width: 900, height: 600 },
];

export default function GalleryPage() {
  return (
    <div className="relative isolate overflow-clip">
      <Leaves side="right" />
      {/* Label bar */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="label-bar border-b border-espresso py-4 font-mono text-caption">
          <span>Gallery</span>
          <span>118 Greenhouse Row</span>
        </div>
      </div>

      {/* Intro */}
      <div>
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-12 md:pt-16">
          <div className="grid grid-cols-1 text-center md:grid-cols-12 md:text-left">
            <div className="md:col-span-7">
              <h1 className="font-display text-[clamp(2.75rem,9vw,4.5rem)] font-light leading-[0.95] tracking-[-0.02em]">
                The room,<br />the counter,<br />the light.
              </h1>
            </div>
            <div className="md:col-span-4 md:col-start-9 flex items-end justify-center pt-8 md:justify-start md:pt-0">
              <p className="max-w-[260px] font-mono text-body leading-[1.8] text-espresso/80">
                Eight photographs from Greenhouse Row, and one from the farm in Decatur. The room does not change quickly. Neither do we.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery grid */}
      <div>
        <div className="pb-24">
          <FilmGallery frames={frames} />
        </div>
      </div>
    </div>
  );
}
