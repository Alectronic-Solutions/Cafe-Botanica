import Link from "next/link";
import RevealOnScroll from "./RevealOnScroll";
import Photo from "./Photo";

export default function HomeAbout() {
  return (
    <section className="overflow-x-clip border-t border-espresso/20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-y-10 py-16 md:grid-cols-12 md:gap-x-12 md:py-24">
          {/* Photo - slides in from left */}
          <RevealOnScroll direction="left" className="md:col-span-5">
            <div className="mx-auto max-w-sm border border-espresso/30 overflow-hidden photo-mount md:max-w-none" style={{ aspectRatio: "4/5", transform: "rotate(-0.4deg)" }}>
              <Photo
                src="/photos/gallery-back-window.jpg"
                alt="Two pendant lamps over a wooden table beside a tall window"
                width={900}
                height={1350}
                sizes="(max-width: 768px) 100vw, 42vw"
                className="h-full w-full object-cover transition-transform duration-700"
                style={{ filter: "sepia(20%) contrast(105%) saturate(110%)" }}
              />
            </div>
            <p className="font-mono text-eyebrow text-espresso/80 mt-3 text-center md:text-left">
              118 Greenhouse Row
            </p>
          </RevealOnScroll>

          {/* Text - slides in from right, delayed */}
          <RevealOnScroll direction="right" delay={120} className="flex flex-col items-center justify-center text-center md:col-span-6 md:col-start-7 md:items-start md:text-left">
            <blockquote className="font-display text-[clamp(1.75rem,4vw,3rem)] font-light leading-[1.08] tracking-[-0.01em] italic text-espresso mb-8">
              If the door is open, the coffee is on. Sit down.
            </blockquote>
            <p className="font-mono text-body leading-[1.9] text-espresso/85 mb-8 max-w-[380px]">
              Margaret Hollis opened the doors in the autumn of 1974. The space
              has changed hands twice since then, each time to someone who
              understood what it was trying to be.
            </p>
            <Link
              href="/about"
              className="border-b border-espresso pb-1 font-mono text-caption text-espresso transition-colors duration-150 hover:border-terracotta hover:text-terracotta-deep"
            >
              Read the story
            </Link>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
