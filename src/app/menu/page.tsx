import Leaves from "@/components/Leaves";
import MenuLedger from "@/components/MenuLedger";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/menu` },
  title: "Menu",
  description: "Espresso, drip, bakery, and seasonal plates at Cafe Botanica.",
};

export default function MenuPage() {
  return (
    <div className="relative isolate overflow-clip pb-24">
      <Leaves side="right" />
      <div>
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-6 md:pt-24">
          <h1 className="font-display text-[clamp(4rem,14vw,10rem)] font-light leading-[0.85] tracking-[-0.03em]">
            Menu
          </h1>
          <p className="mt-6 max-w-md font-mono text-body leading-[1.8] text-espresso/80">
            Order at the counter and sit anywhere. If you have an allergy, tell
            us before you order.
          </p>
        </div>
      </div>
      <MenuLedger />
    </div>
  );
}
