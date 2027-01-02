import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/accessibility` },
  title: "Accessibility",
  description: "How this sample cafe website works for people using assistive technology.",
};

const sections: { heading: string; text: string[]; email?: string }[] = [
  {
    heading: "What we aim for",
    text: [
      "We build to the Web Content Accessibility Guidelines 2.1 at Level AA, the standard the Americans with Disabilities Act rule for public websites uses.",
    ],
  },
  {
    heading: "What works",
    text: [
      "The menu, the receipt, the gallery, the form and the chat all work from a keyboard. Press Tab once and a link offers to skip the menu. An outline shows where you are.",
      "Headings, lists and labels are real ones, and photographs have descriptions. Text stands out from its background by at least 4.5 to 1, and you can double its size.",
      "The opening film, the leaves and the steam stop with one button. If your device asks for less motion, they never start.",
    ],
  },
  {
    heading: "What we checked",
    text: [
      "Every page, in January 2027, with axe, a tool that looks for accessibility mistakes, at phone and desktop sizes. Then by hand: keyboard only, larger text, a screen 320 pixels wide, high contrast colors and reduced motion.",
    ],
  },
  {
    heading: "What we have not checked",
    text: [
      "People who use a screen reader, voice control or a magnifier every day have not tried the site yet. They would notice things we miss.",
    ],
  },
  {
    heading: "Tell us",
    text: ["The cafe is made up, so its phone and email reach nobody. If something gets in your way, write to the person who built the site:"],
    email: "hello@alectronicsolutions.com",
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
            {section.email ? (
              <p className="mt-2">
                <a href={`mailto:${section.email}`} className="inline-block py-1 underline underline-offset-4 hover:text-terracotta">{section.email}</a>
              </p>
            ) : null}
          </section>
        ))}
      </div>
    </div>
  );
}
