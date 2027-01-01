import type { Metadata } from "next";
import Leaves from "@/components/Leaves";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/about` },
  title: "About",
  description:
    "Cafe Botanica has been an espresso bar and bakery on Greenhouse Row since 1974. The story behind the space, the sourcing, and the room.",
};

const STORY = [
  {
    label: "Sourcing",
    body: "The coffee comes from three farms we have bought from for more than a decade. Ethiopia, Guatemala, Colombia. We visit once a year. The bread flour is stone-milled sixty miles north. The produce arrives twice a week from a farm in Decatur that has been supplying us since 1991.",
  },
  {
    label: "The greenhouse",
    body: "The glass structure at the back of the building predates us by thirty years. We use it to grow the herbs and flowers that go into the Botanicals section of the menu. Nettle, chamomile, mint, lemon verbena. In winter, paperwhites and forced bulbs. Nothing is wasted.",
  },
  {
    label: "The room",
    body: "Fourteen tables. A long counter with six stools. People come here to think, read, or talk quietly. We have never put in speakers. We do not plan to.",
  },
];

export default function About() {
  return (
    <div className="relative isolate overflow-clip">
      <Leaves side="right" />
      {/* Label bar */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="label-bar border-b border-espresso py-4 font-mono text-caption">
          <span>The Story</span>
          <span>Est. 1974</span>
        </div>
      </div>

      {/* Founding - asymmetric 7/5 grid */}
      <div>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-y-12 py-14 md:grid-cols-12 md:gap-x-10 md:py-32">
            <div className="col-span-1 text-center md:col-span-7 md:text-left">
              <h1 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em]">
                A place that does<br />
                not hurry.
              </h1>
              <div className="mx-auto mt-10 max-w-[480px] space-y-5 font-mono text-body leading-[1.85] text-espresso/85 md:mx-0">
                <p>
                  Margaret Hollis opened the doors on Greenhouse Row in the autumn of 1974.
                  The neighborhood was quiet then. A few artists, a print shop, the
                  botanical society two blocks north. She pulled espresso on a second-hand
                  La Pavoni and sold bread she baked in a rented kitchen before dawn.
                </p>
                <p>
                  The space has changed hands twice since then, each time to someone who
                  understood what it was trying to be. Not a concept. Not a brand. A room
                  where the morning moves slowly and the coffee is worth paying attention to.
                </p>
                <p>
                  We grow herbs and a few flowers in the greenhouse attached to the rear
                  of the building. Some end up in the drinks. Some end up on the plates.
                  Most are just there to look at.
                </p>
              </div>
            </div>

            {/* Photograph */}
            <div className="col-span-1 md:col-span-5">
              <div className="drift aspect-3/4">
                <Photo
                  src="/photos/gallery-back-window.jpg"
                  alt="Two pendant lamps over a wooden table beside a tall window"
                  width={900}
                  height={1350}
                  sizes="(max-width: 768px) 100vw, 42vw"
                />
              </div>
              <p className="mt-3 text-center font-mono text-eyebrow text-espresso/80 md:text-left">
                118 Greenhouse Row
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* The lean-to at the back, then the rest of the story */}
      <figure>
        <div className="drift h-[46svh] border-x-0 lg:h-[78svh]">
          <Photo
            src="/photos/greenhouse.jpg"
            alt="A lean-to greenhouse against a brick wall, full of clay pots, with an arch open to the garden"
            width={1800}
            height={1192}
            sizes="100vw"
          />
        </div>
        <figcaption className="mx-auto max-w-6xl px-6 pt-3 font-mono text-eyebrow text-espresso/80">
          The greenhouse, June
        </figcaption>
      </figure>

      <dl className="mx-auto max-w-6xl px-6 py-14 md:py-24">
        {STORY.map(({ label, body }) => (
          <div key={label} className="grid gap-x-12 gap-y-3 border-t border-espresso py-8 md:grid-cols-12 md:py-12">
            <dt className="font-display text-h3 font-light leading-none tracking-[-0.02em] md:col-span-5">{label}</dt>
            <dd className="max-w-[60ch] font-mono text-body leading-[1.85] text-espresso/90 md:col-span-7">{body}</dd>
          </div>
        ))}
      </dl>

      <div className="bg-espresso text-linen">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-36">
          <blockquote className="max-w-4xl font-display text-[clamp(2.4rem,7vw,6rem)] font-light leading-[0.98] tracking-[-0.02em]">
            If the door is open, the coffee is on. Sit down.
          </blockquote>
          <p className="mt-8 font-mono text-body-sm text-linen/80">Margaret Hollis, 1974</p>
        </div>
      </div>
    </div>
  );
}
