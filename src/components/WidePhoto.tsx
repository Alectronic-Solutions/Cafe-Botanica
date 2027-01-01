import Photo from "./Photo";

/** A photograph from edge to edge. It develops like a print in the tray and drifts inside its frame (globals.css). */
export default function WidePhoto({ caption, tall = false, ...photo }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  tall?: boolean;
  hasSmall?: boolean;
}) {
  return (
    <figure>
      <div className={`drift border-x-0 h-[52svh] ${tall ? "lg:h-[88svh]" : "lg:h-[78svh]"}`}>
        <Photo {...photo} sizes="max(100vw, 80svh)" />
      </div>
      <figcaption className="mx-auto max-w-6xl px-6 pt-3 font-mono text-body-sm text-espresso/85">{caption}</figcaption>
    </figure>
  );
}
