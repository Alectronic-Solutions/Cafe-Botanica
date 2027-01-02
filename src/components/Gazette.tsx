const notices = [
  { label: "Bakery", text: "Cardamom buns land at 7:30 am. First come." },
  { label: "Midday", text: "The lentil bowl stays the default plate through the cold months." },
  { label: "Hours", text: "Closed Sundays. The bakers sleep in." },
];

export default function Gazette() {
  const monthYear = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <section id="gazette" aria-labelledby="gazette-heading" className="bg-espresso text-linen">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pb-8 font-mono text-body-sm md:pb-12">
          <h2 id="gazette-heading">This month at the counter</h2>
          <span className="text-linen/80">{monthYear}</span>
        </div>
        <dl>
          {notices.map((n) => (
            <div key={n.label} className="ink-row grid gap-x-10 gap-y-2 py-6 md:grid-cols-[9rem_minmax(0,1fr)] md:items-baseline md:py-9">
              <dt className="font-mono text-body-sm text-terracotta-light">{n.label}</dt>
              <dd className="font-display text-[clamp(1.6rem,3.6vw,3rem)] font-light leading-[1.08] tracking-[-0.015em]">{n.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
