import { span } from "@/lib/clock";
import type { Metadata } from "next";
import Leaves from "@/components/Leaves";
import WidePhoto from "@/components/WidePhoto";
import ContactForm from "@/components/ContactForm";
import {
  cafeAddress,
  cafeCity,
  cafeRegion,
  cafePostal,
  cafePhone,
  hours,
  visit,
} from "@/data/botanica";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/contact` },
  title: "Contact",
  description:
    "Get in touch with Cafe Botanica. 118 Greenhouse Row, Downtown Lodi, California.",
};

export default function ContactPage() {
  return (
    <div className="relative isolate overflow-clip">
      <Leaves side="right" />
      {/* Label bar */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="label-bar border-b border-espresso py-4 font-mono text-caption">
          <span>Contact</span>
          <span>Lodi, CA</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-y-16 py-14 md:grid-cols-12 md:gap-x-10 md:py-28">

          {/* Left - form */}
          <div className="md:col-span-7">
            <div>
              <h1 className="mb-10 text-center font-display text-[clamp(2.75rem,9vw,4.5rem)] font-light leading-[0.95] tracking-[-0.02em] md:text-left">
                Write to us.
              </h1>
              <ContactForm />
            </div>
          </div>

          {/* Right - info */}
          <div className="md:col-span-4 md:col-start-9">
            <div className="space-y-10 border-t border-espresso pt-12 text-center md:border-t-0 md:pt-0 md:text-left">
              {/* Address */}
              <div>
                <p className="font-mono text-caption text-terracotta-deep mb-3">
                  Find us
                </p>
                <address className="font-mono text-body leading-[1.9] not-italic text-balance text-espresso/85">
                  {cafeAddress}<br />
                  {cafeCity}, {cafeRegion} {cafePostal}
                </address>
                <a
                  href={`tel:${cafePhone}`}
                  className="block mt-2 font-mono text-body text-espresso/85 hover:text-terracotta-deep transition-colors duration-150"
                >
                  (209) 555-0174
                </a>
              </div>

              {/* Hours */}
              <div>
                <p className="font-mono text-caption text-terracotta-deep mb-3">
                  Hours
                </p>
                <dl id="hours" className="mx-auto max-w-xs text-left font-mono text-body leading-[1.9] md:mx-0 md:max-w-none">
                  {hours.schedule.map((d) => (
                    <div key={d.day} className="flex justify-between gap-4 border-b border-espresso/15 py-2 last:border-b-0">
                      <dt className="text-espresso/80">{d.day}</dt>
                      <dd className="tabular-nums text-espresso/90">
                        {d.open && d.close
                          ? `${span(d.open, d.close)}`
                          : <span className="text-espresso/80">Closed</span>
                        }
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 font-mono text-caption text-espresso/80 leading-snug">
                  {hours.note}
                </p>
              </div>

              {/* Email */}
              <div>
                <p className="font-mono text-caption text-terracotta-deep mb-3">
                  Email
                </p>
                <a
                  href="mailto:hello@cafebotanica.example"
                  className="font-mono text-body [overflow-wrap:anywhere] text-espresso/85 hover:text-terracotta-deep transition-colors duration-150"
                >
                  hello@<wbr />cafebotanica.example
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <WidePhoto
        src="/photos/front-door.jpg"
        alt="A wooden door between tall dark windows, two steps up, with big potted leaves on either side"
        width={2000}
        height={1333}
        caption="Look for the wooden door"
        hasSmall
      />

      <div className="mx-auto max-w-6xl px-6">
        {/* Before you come: the questions the phone gets */}
        <section aria-labelledby="visit-heading" className="grid grid-cols-1 gap-y-8 py-14 md:grid-cols-12 md:gap-x-10 md:py-20">
          <h2 id="visit-heading" className="text-center font-display text-h2 font-light leading-[0.98] tracking-[-0.02em] md:col-span-4 md:text-left">
            Before you come.
          </h2>
          <dl className="font-mono text-body leading-[1.8] md:col-span-8">
            {visit.map((v) => (
              <div key={v.q} className="grid gap-x-8 gap-y-1 border-b border-espresso/15 py-4 first:pt-0 last:border-b-0 sm:grid-cols-[14rem_minmax(0,1fr)]">
                <dt className="font-bold">{v.q}</dt>
                <dd className="text-espresso/85">{v.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
