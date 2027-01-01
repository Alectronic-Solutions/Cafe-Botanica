import { allergyNote, menu } from "@/data/botanica";
import type { MenuCategory } from "@/types";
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
      className="menu-dots mx-3 min-w-6 flex-1 overflow-hidden whitespace-nowrap font-mono text-eyebrow text-espresso/80 leading-none self-end pb-1"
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

function Category({ name, note, items }: MenuCategory) {
  const photo = CATEGORY_PHOTOS[name];

  return (
    <section aria-labelledby={`menu-${name.toLowerCase()}`} className="border-t border-espresso pt-10 pb-14 md:pt-16 md:pb-24">
      <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 pb-6 md:pb-10">
        <h3 id={`menu-${name.toLowerCase()}`} className="font-display text-display font-light leading-[0.9] tracking-[-0.03em]">
          {name}
        </h3>
        <p className="max-w-[34ch] font-mono text-body-sm leading-[1.7] text-espresso/80">{note}</p>
      </div>
      <div className="grid grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-12">
        {photo && (
          <figure className="md:sticky md:top-24 md:col-span-4 md:self-start">
            <div className="drift aspect-3/2 md:aspect-4/5">
              <Photo
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) 100vw, 340px"
              />
            </div>
            <figcaption className="mt-2 font-mono text-eyebrow text-espresso/80">{photo.caption}</figcaption>
          </figure>
        )}
        <ul className="md:col-span-8">
          {items.map((item) => (
            <Row key={item.name} {...item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function MenuLedger() {
  return (
    <section id="menu" className="py-2">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        {/* Ledger header */}
        <div>
          <div className="label-bar border-b border-[rgba(44,42,41,0.18)] pb-4 pt-6 md:pt-14 font-mono text-caption text-espresso/80">
            <h2 className="font-mono text-caption">The Ledger</h2>
            <span>Prices in USD</span>
          </div>
        </div>

        {menu.map((category) => (
          <Category key={category.name} {...category} />
        ))}

        <div>
          <div className="border-t border-[rgba(44,42,41,0.18)] pt-4 pb-14 font-mono text-caption leading-relaxed text-espresso/80 text-center md:text-right">
            <p>All items seasonal. Menu changes without notice.</p>
            <p className="mx-auto mt-3 max-w-[62ch] md:mr-0">{allergyNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
