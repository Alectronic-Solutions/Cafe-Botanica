import type { Metadata, Viewport } from "next";
import { Fraunces, Space_Mono } from "next/font/google";
import "./globals.css";
import "./sample-bar.css";
import SampleBar from "@/components/SampleBar";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { cafeName, siteOrigin, siteUrl } from "@/data/botanica";
import DemoNotice from "./DemoNotice";
import CafeChat from "@/components/chat/CafeChat";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const ogImage = `${basePath}/og.png`;

// Tint the mobile browser chrome linen so the page runs edge to edge.
export const viewport: Viewport = {
  themeColor: "#F7F4EE",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  alternates: { canonical: siteUrl },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
  title: {
    default: "Cafe Botanica: Greenhouse Row",
    template: "%s: Cafe Botanica",
  },
  description:
    "An espresso bar and bakery on Greenhouse Row, Atlanta. Pouring since 1974.",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: cafeName,
    title: "Cafe Botanica: Greenhouse Row",
    description:
      "An espresso bar and bakery on Greenhouse Row, Atlanta. Pouring since 1974.",
    images: [{ url: ogImage, width: 1200, height: 630, alt: cafeName }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cafe Botanica: Greenhouse Row",
    description:
      "An espresso bar and bakery on Greenhouse Row, Atlanta. Pouring since 1974.",
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${spaceMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Mark the document as JS-enabled before paint so the scroll-reveal
            styles only hide content when they can actually reveal it again.
            Without JS (or before hydration) content stays visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-1000 focus:bg-espresso focus:px-4 focus:py-2 focus:font-mono focus:text-eyebrow focus:text-linen"
        >
          Skip to content
        </a>
        <SampleBar />
        <SiteNav />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <DemoNotice />
        <CafeChat />
      </body>
    </html>
  );
}
