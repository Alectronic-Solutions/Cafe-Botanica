import { allergyNote, menu } from "@/data/botanica";
import type { MenuCategory } from "@/types";
import RevealOnScroll from "./RevealOnScroll";
import Photo from "./Photo";

const CATEGORY_PHOTOS: Record<
  string,
  { src: string; alt: string; caption: string; width: number; height: number }
> = {
  Morning:    { src: "/photos/gallery-espresso.jpg", alt: "Espresso pulled short at the bar",    caption: "Bar service",        width: 900, height: 1184 },
  Midday:     { src: "/photos/gallery-table.jpg",   alt: "Table two before the midday service", caption: "Table two, before service",  width: 900, height: 600 },
  Bakery:     { src: "/photos/gallery-pie.jpg",    alt: "Apple crumble pie with one slice gone",              caption: "Apple crumble pie",            width: 900, height: 600 },
  Botanicals: { src: "/photos/gallery-east-wall.jpg", alt: "Broad green leaves in front of the east wall", caption: "East wall, summer light", width: 900, height: 1260 },
};

function DotLeader() {
  return (
    <span
      aria-hidden
      className="mx-3 min-w-6 flex-1 overflow-hidden whitespace-nowrap font-mono text-eyebrow text-espresso/80 leading-none self-end pb-1"
      style={{ letterSpacing: "0.05em" }}
    >
      {"·".repeat(120)}
    </span>
  );
}

function Row({ name, description, contains, price, tag, isAvailable }: MenuCategory["items"][number]) {
  return (
    <li className={`menu-row py-4 border-b border-[rgba(44,42,41,0.12)] last:border-b-0 ${isAvailable ? "" : "opacity-40"}`}>
      <div className="flex items-baseline">
        <span className="min-w-0 font-display font-bold text-[20px] leading-tight tracking-[-0.01em]">{name}</span>
        {tag && (
          <span className="ml-3 hidden font-mono text-eyebrow text-terracotta-deep shrink-0 sm:inline">
            {tag}
          </span>
        )}
        {!isAvailable && (
          <span className="ml-3 hidden font-mono text-eyebrow text-espresso/80 shrink-0 sm:inline">
            86&apos;d
          </span>
        )}
        <DotLeader />
        <span className="font-mono text-body tabular-nums shrink-0 text-espresso">${price.toFixed(2)}</span>
      </div>
      {(tag || !isAvailable) && (
        <p className="mt-1.5 font-mono text-eyebrow sm:hidden">
          {tag && <span className="text-terracotta-deep">{tag}</span>}
          {tag && !isAvailable && <span>, </span>}
          {!isAvailable && <span className="text-espresso/80">86&apos;d</span>}
        </p>
      )}
      <p className="mt-2 font-mono text-body-sm tracking-tight leading-relaxed text-espresso/80 max-w-full">
        {description}
        {contains && <span className="block text-espresso/80">Contains {contains}.</span>}
      </p>
    </li>
  );
}

function PhotoMount({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure className="mx-auto mt-7 w-full max-w-xs group photo-mount md:max-w-none" style={{ transform: "rotate(-0.6deg)" }}>
      <div className="border border-[rgba(44,42,41,0.28)] p-1.25 bg-linen">
        <div className="border border-[rgba(44,42,41,0.12)] relative overflow-hidden aspect-3/2 md:aspect-4/5">
          <Photo
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 768px) 80vw, 220px"
            className="absolute inset-0 h-full w-full object-cover film-frame"
          />
          <span aria-hidden className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[rgba(44,42,41,0.3)] pointer-events-none" />
          <span aria-hidden className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[rgba(44,42,41,0.3)] pointer-events-none" />
        </div>
      </div>
      <figcaption className="mt-1.5 text-center font-mono text-eyebrow text-espresso/80 md:pl-1.5 md:text-left">
        {caption}
      </figcaption>
    </figure>
  );
}

function Category({ name, note, items }: MenuCategory) {
  const photo = CATEGORY_PHOTOS[name];

  return (
    <section aria-labelledby={`menu-${name.toLowerCase()}`} className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-12 pt-10 pb-12 border-t border-[rgba(44,42,41,0.18)]">
      {/* Left column - slides in from left */}
      <RevealOnScroll direction="left" className="md:col-span-3 flex flex-col items-center text-center md:items-stretch md:text-left">
        <h3 id={`menu-${name.toLowerCase()}`} className="font-display text-h3 font-bold leading-[0.95] tracking-[-0.02em]">
          {name}
        </h3>
        <p className="mt-3 font-mono text-caption text-espresso/80 leading-[1.6]">
          {note}
        </p>
        {photo && (
          <PhotoMount src={photo.src} alt={photo.alt} caption={photo.caption} width={photo.width} height={photo.height} />
        )}
      </RevealOnScroll>

      {/* Right column - stagger items */}
      <RevealOnScroll stagger delay={80} className="md:col-span-9 ">
        <ul>
          {items.map((item) => (
            <Row key={item.name} {...item} />
          ))}
        </ul>
      </RevealOnScroll>
    </section>
  );
}

export default function MenuLedger() {
  return (
    <section id="menu" className="py-2">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        {/* Ledger header */}
        <RevealOnScroll direction="fade">
          <div className="label-bar border-b border-[rgba(44,42,41,0.18)] pb-4 pt-6 md:pt-14 font-mono text-caption text-espresso/80">
            <h2 className="font-mono text-caption">The Ledger</h2>
            <span>Prices in USD</span>
          </div>
        </RevealOnScroll>

        {menu.map((category) => (
          <Category key={category.name} {...category} />
        ))}

        <RevealOnScroll direction="fade" delay={100}>
          <div className="border-t border-[rgba(44,42,41,0.18)] pt-4 pb-14 font-mono text-caption leading-relaxed text-espresso/80 text-center md:text-right">
            <p>All items seasonal. Menu changes without notice.</p>
            <p className="mx-auto mt-3 max-w-[62ch] md:mr-0">{allergyNote}</p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
