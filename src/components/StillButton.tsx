"use client";

import { useSyncExternalStore } from "react";
import { isStill, onStill, setStill } from "@/lib/still";

/** Stops the steam, the leaves and the shadows. Hidden when the visitor already asked for less motion. */
export default function StillButton({ className = "" }: { className?: string }) {
  const still = useSyncExternalStore(onStill, isStill, () => false);
  return (
    <button type="button" onClick={() => setStill(!still)} className={`still-button ${className}`}>
      {still ? "Play motion" : "Pause motion"}
    </button>
  );
}
