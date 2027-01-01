import Link from "next/link";
import Photo from "./Photo";

const frames = [
  { src: "/photos/gallery-counter.jpg", alt: "The counter, early morning", width: 900, height: 1348 },
  { src: "/photos/gallery-table.jpg", alt: "A latte on table two, before service", width: 900, height: 600 },
  { src: "/photos/gallery-espresso.jpg", alt: "Espresso, pulled short", width: 900, height: 1184 },
  { src: "/photos/gallery-pie.jpg", alt: "Apple crumble pie with one slice gone", width: 900, height: 600 },
  { src: "/photos/gallery-east-wall.jpg", alt: "East wall, summer light", width: 900, height: 1260 },
  { src: "/photos/gallery-closing.jpg", alt: "Low sun across empty tables at closing", width: 790, height: 600 },
];

/** A row of prints that slides past as you scroll. With no scroll animation it is a plain grid. */
export default function HomeGalleryTeaser() {
  return (
    <section aria-labelledby="gallery-heading" className="strip border-t border-espresso/20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-6 pt-14 pb-8 md:pt-24 md:pb-12">
        <h2 id="gallery-heading" className="font-display text-h2 font-light leading-none tracking-[-0.02em]">
          The room, mostly unposed.
        </h2>
        <Link href="/gallery" className="ink-link">
          All photographs
        </Link>
      </div>
      <div className="strip-row">
        {frames.map((f) => (
          <Photo key={f.src} {...f} sizes="(max-width: 768px) 70vw, 560px" />
        ))}
      </div>
    </section>
  );
}
