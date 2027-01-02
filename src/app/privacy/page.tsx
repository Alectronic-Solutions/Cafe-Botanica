import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/privacy` },
  title: "Privacy Policy",
  description: "What this sample cafe website does with what you type.",
};

const sections = [
  {
    heading: "Who made this",
    text: [
      "Cafe Botanica is a made-up cafe. Alectronic Solutions built the site as an example of its work.",
    ],
  },
  {
    heading: "The contact form",
    text: [
      "The form sends nothing. What you type stays in your browser and is gone when you leave the page.",
    ],
  },
  {
    heading: "The menu receipt",
    text: [
      "Tapping items on the home page adds up prices in your browser. It is not an order and nobody receives it.",
    ],
  },
  {
    heading: "The chat",
    text: [
      "When you ask the chat a question, your message and the earlier messages in that conversation go to an AI model hosted by Cloudflare, which writes the answer. Please leave out names, phone numbers and anything private.",
      "The answers come from a computer and can be wrong. No person reads along.",
    ],
  },
  {
    heading: "Cookies and tracking",
    text: [
      "The site sets no advertising or analytics cookies. The company that hosts it sees basic request details, such as your IP address, as any web host does.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <div className="border-b border-espresso pb-8 pt-14 md:pt-20">
        <h1 className="font-display text-[clamp(2.75rem,9vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em]">Privacy Policy</h1>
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
