import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/accessibility` },
  title: "Accessibility",
  description: "How this sample cafe website works for people using assistive technology.",
};

const sections = [
  {
    heading: "What we aim for",
    text: [
      "We build to the Web Content Accessibility Guidelines 2.1 at Level AA.",
    ],
  },
  {
    heading: "What we checked",
    text: [
      "Automated checks at phone and desktop sizes, and keyboard use of the menu, receipt, form and chat. With reduced motion turned on, the receipt stays flat and the page does not animate.",
    ],
  },
  {
    heading: "What we have not checked",
    text: [
      "No one has tested the site with a screen reader yet.",
    ],
  },
  {
    heading: "Tell us",
    text: [
      "If something gets in your way, write to Alectronic Solutions through the link at the bottom of this page.",
    ],
  },
];

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <div className="border-b border-espresso pb-8 pt-14 md:pt-20">
        <h1 className="font-display text-[clamp(2.75rem,9vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em]">Accessibility</h1>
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
