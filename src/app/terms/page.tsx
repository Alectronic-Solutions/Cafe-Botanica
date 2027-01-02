import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/terms` },
  title: "Terms of Use",
  description: "Terms of use for this sample cafe website.",
};

const sections = [
  {
    heading: "A sample site",
    text: [
      "Cafe Botanica does not exist. The address, phone number, menu, prices, hours, people and gatherings are invented. Please do not travel to it or plan around it.",
    ],
  },
  {
    heading: "Nothing is for sale",
    text: [
      "The site takes no orders, payments or reservations. The receipt on the home page only adds up numbers.",
    ],
  },
  {
    heading: "The chat",
    text: [
      "The chat is an AI that answers from the pages of this site. It can be wrong.",
    ],
  },
  {
    heading: "Photographs and text",
    text: [
      "Photographs belong to the people who took them. Alectronic Solutions made the design and the text.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <div className="border-b border-espresso pb-8 pt-14 md:pt-20">
        <h1 className="font-display text-[clamp(2.75rem,9vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em]">Terms of Use</h1>
        <p className="mt-5 font-mono text-body-sm text-espresso/80">Last updated January 2027</p>
      </div>

      <div className="space-y-10 py-12 font-mono text-body leading-[1.9] text-espresso/80">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-3 font-display text-[1.75rem] font-light leading-tight text-espresso">{section.heading}</h2>
            {section.text.map((line) => (
              <p key={line} className="mt-4 first-of-type:mt-0">{line}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
