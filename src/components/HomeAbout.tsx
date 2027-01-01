import Link from "next/link";
import Inked from "./Inked";
import Leaves from "./Leaves";
import Photo from "./Photo";

export default function HomeAbout() {
  return (
    <section className="relative isolate overflow-clip border-t border-espresso/20">
      <Leaves kind="branch" side="right" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-10 px-6 py-16 md:grid-cols-12 md:gap-x-12 md:py-28">
        <div className="drift aspect-4/5 md:col-span-5">
          <Photo
            src="/photos/gallery-back-window.jpg"
            alt="Two pendant lamps over a wooden table beside a tall window"
            width={900}
            height={1350}
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </div>
        <div className="flex flex-col items-start justify-end md:col-span-7">
          <blockquote className="font-display text-[clamp(2.4rem,6vw,5rem)] font-light leading-[0.98] tracking-[-0.02em]">
            <Inked text="If the door is open, the coffee is on. Sit down." />
          </blockquote>
          <p className="mt-8 max-w-[44ch] font-mono text-body leading-[1.9] text-espresso/90">
            Margaret Hollis opened the doors in the autumn of 1974. The space has changed hands twice since then, each
            time to someone who understood what it was trying to be.
          </p>
          <Link href="/about" className="ink-link mt-8">
            Read the story
          </Link>
        </div>
      </div>
    </section>
  );
}
