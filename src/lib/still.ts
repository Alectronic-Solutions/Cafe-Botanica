/* The "Pause motion" switch. It is one setting for the whole site, kept in this
   browser. The inline script in layout.tsx puts it back before the page paints. */
const KEY = "botanica-still";

export const isStill = () => document.documentElement.classList.contains("still");

export function setStill(on: boolean) {
  document.documentElement.classList.toggle("still", on);
  try {
    localStorage.setItem(KEY, on ? "1" : "0");
  } catch {
    /* Private windows can refuse storage. The switch still works on this page. */
  }
  window.dispatchEvent(new Event("botanica-still"));
}

export function onStill(fn: () => void) {
  window.addEventListener("botanica-still", fn);
  return () => window.removeEventListener("botanica-still", fn);
}
