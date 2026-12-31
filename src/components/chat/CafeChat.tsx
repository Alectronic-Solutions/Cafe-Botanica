"use client";

import { type ComponentType, useEffect, useState } from "react";
import type { DemoChatProps } from "./DemoChat";

const chat: DemoChatProps = {
  site: "cafe-botanica",
  name: "the counter",
  note: "An AI assistant for a made-up cafe. It cannot take an order or hold a table.",
  greeting: "Morning. Ask me about the menu, the hours or the gatherings.",
  starters: ["What has no coffee in it?", "Are you open on Sunday?", "What sells out first?"],
  base: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  pages: { "/menu": "Menu", "/about": "About", "/gatherings": "Gatherings", "/gallery": "Gallery", "/contact": "Contact" },
  theme: {
    "--chat-main": "#2C2A29",
    "--chat-on-main": "#F7F4EE",
    "--chat-paper": "#F7F4EE",
    "--chat-card": "#FFFFFF",
    "--chat-ink": "#2C2A29",
    "--chat-line": "#A39D93",
    "--chat-font": "var(--font-mono), monospace",
    "--chat-head-font": "var(--font-display), Georgia, serif",
    "--chat-radius": "2px",
  },
};

/** Fetched after the page has loaded, so it never slows the first paint. */
export default function CafeChat() {
  const [Chat, setChat] = useState<ComponentType<DemoChatProps> | null>(null);
  useEffect(() => {
    let gone = false;
    const start = () =>
      void import("./DemoChat").then((m) => {
        if (!gone) setChat(() => m.DemoChat);
      });
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      gone = true;
      window.removeEventListener("load", start);
    };
  }, []);
  return Chat ? <Chat {...chat} /> : null;
}
