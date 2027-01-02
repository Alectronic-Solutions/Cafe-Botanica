import { clock, span } from "@/lib/clock";
import { hours, nextGatherings } from "@/data/botanica";

function formatDate(iso: string): { day: string; month: string; weekday: string } {
  const d = new Date(`${iso}T00:00:00`);
  const day = String(d.getDate()).padStart(2, "0");
  const month = d
    .toLocaleString("en-US", { month: "short" });
  const weekday = d
    .toLocaleString("en-US", { weekday: "short" });
  return { day, month, weekday };
}

interface GatheringsProps {
  /** Header bar title. The Gatherings page passes its own so the page H1 is not repeated. */
  heading?: string;
  /** The home page has just printed the hours, so it leaves them out here. */
  showHours?: boolean;
}

export default function Gatherings({ heading = "Gatherings", showHours = true }: GatheringsProps) {
  // The site is a static export: this runs at build time, so each deploy prints
  // the next three evenings.
  const upcoming = nextGatherings(new Date());

  return (
    <section id="gatherings" className="mx-auto max-w-6xl overflow-x-clip px-6">
      <div className="grid grid-cols-1 gap-y-12 py-14 md:grid-cols-12 md:gap-x-10 md:py-28">
        {/* Gatherings list */}
        <div className={showHours ? "md:col-span-7" : "md:col-span-9"}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-espresso pb-5">
              <h2 className="font-display text-h2 font-light leading-none tracking-[-0.02em]">{heading}</h2>
              <span className="font-mono text-body-sm text-espresso/80">By reservation</span>
            </div>

            <ul className="ink-list">
              {upcoming.map((g) => {
                const { day, month, weekday } = formatDate(g.date);
                return (
                  <li key={g.title} className="flex gap-5 border-b border-espresso/20 py-6">
                    <div className="w-16 shrink-0 border-r border-espresso/20 pr-4 text-center">
                      <div className="font-display text-4xl font-light leading-none">
                        {day}
                      </div>
                      <div className="mt-1.5 font-mono text-eyebrow leading-snug text-espresso/80">
                        {month}
                        <br />
                        {weekday}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-mono text-body font-bold">{g.title}</h3>
                      <p className="mt-1 font-mono text-caption text-espresso/80 tabular-nums">
                        {clock(g.time)}, {g.seats} seats, ${g.price} each
                      </p>
                      <p className="mt-2 font-mono text-body-sm leading-relaxed text-espresso/80">
                        {g.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
        </div>

        {showHours && (
        <div className="md:col-span-5 md:col-start-9">
          <aside aria-labelledby="hours-heading" className="border border-espresso">
            <h2 id="hours-heading" className="border-b border-espresso px-5 py-4 font-display text-[1.75rem] font-light leading-none">
              Hours
            </h2>
            <dl className="px-5 py-2">
              {hours.schedule.map((d) => (
                <div
                  key={d.day}
                  className="flex justify-between border-b border-espresso/20 py-2.5 font-mono text-body last:border-b-0"
                >
                  <dt>{d.day}</dt>
                  <dd className="tabular-nums">
                    {d.open && d.close ? (
                      `${span(d.open, d.close)}`
                    ) : (
                      <span className="text-espresso/80">Closed</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-espresso px-5 py-4 font-mono text-body-sm leading-snug text-espresso/80">
              {hours.note}
            </p>
          </aside>
        </div>
        )}
      </div>
    </section>
  );
}
