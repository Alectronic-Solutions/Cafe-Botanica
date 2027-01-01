"use client";

import { useState } from "react";
import Photo from "./Photo";

export interface FilmFrame {
  src: string;
  alt: string;
  caption?: string;
  /** Grid columns out of 12 at md+. Each row group must sum to 12. */
  span?: 4 | 6 | 8;
  /** Intrinsic pixel dimensions of the source JPG (prevents layout shift). */
  width?: number;
  height?: number;
}

interface FilmGalleryProps {
  frames: FilmFrame[];
  /** Section heading - defaults to none. */
  heading?: string;
}

const SPAN_CLASS: Record<number, string> = {
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
};

// Desktop: every print in a row shares one height, so mixed widths still line
// up. Phones: one print per row at its true shape, capped to the screen.
const PRINT = "drift aspect-(--ar) max-h-[75svh] w-full md:aspect-auto md:h-104 md:max-h-none";

export default function FilmGallery({ frames, heading }: FilmGalleryProps) {
  const [negative, setNegative] = useState(false);

  return (
    <section aria-label={heading ?? "Photographs"} className="mx-auto max-w-6xl px-6">
      <p className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-body-sm">
        <button type="button" className="still-button hover:bg-espresso hover:text-linen" onClick={() => setNegative(!negative)}>
          {negative ? "Develop the prints" : "Show the negatives"}
        </button>
        <span className="text-espresso/85">{negative ? "Point at one, or tap it, to develop it." : "Shot on film, more or less."}</span>
      </p>
      <div data-negative={negative || undefined} className="contact-sheet grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-12 md:gap-y-12">
        {frames.map(({ src, alt, caption, span = 4, width = 900, height = 600 }) => (
          <figure key={src} className={SPAN_CLASS[span]}>
            <div className={PRINT} style={{ "--ar": `${width} / ${height}` } as React.CSSProperties}>
              <Photo
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes={span === 8 ? "(max-width: 768px) 100vw, 66vw" : span === 6 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
              />
            </div>
            {caption && <figcaption className="mt-2.5 font-mono text-body-sm text-espresso/85">{caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}
