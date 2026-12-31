/*
  Bends the paper. Every strip of the ticket ([data-paper]) is a flat piece of
  one long sheet. Near the slot the sheet comes out leaning and straightens up.
  Near the top of the screen it rolls over backwards. Each strip is placed on
  that curve from its distance along the sheet, so the strips always meet.
*/
const LEAN = 1.15; // radians, where the paper leaves the slot
const CURVE = 170; // px of paper it takes to straighten
const ROLL = 95; // px, radius of the roll at the top
const LIFT = CURVE - (CURVE * Math.sin(LEAN)) / LEAN;

export function startPrinter(root: HTMLElement): (() => void) | undefined {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const printer = root.querySelector<HTMLElement>("[data-printer]");
  if (!printer) return;
  const strips = Array.from(root.querySelectorAll<HTMLElement>("[data-paper]"));
  let mid: number[] = [];
  let raf = 0;
  let near = false;

  const wake = () => {
    if (!raf && near) raf = requestAnimationFrame(draw);
  };

  function measure() {
    for (const s of strips) s.style.transform = "";
    mid = strips.map((s) => {
      const r = s.getBoundingClientRect();
      return r.top + window.scrollY + r.height / 2;
    });
    near = true;
    wake();
  }

  function draw() {
    raf = 0;
    if (still.matches) {
      for (const s of strips) {
        s.style.transform = "";
        s.style.removeProperty("--dark");
      }
      return;
    }
    const slot = printer!.getBoundingClientRect().top + 10;
    const top = 57 + ROLL; // under the menu bar
    strips.forEach((s, i) => {
      const y = mid[i] - window.scrollY;
      const out = slot - y; // paper between this strip and the slot
      if (y < -400 || y > window.innerHeight + 300) return;
      let to = y;
      let z = 0;
      let turn = 0;
      if (out < CURVE) {
        const u = Math.max(0, out);
        const a = LEAN * (1 - u / CURVE);
        const rise = (CURVE / LEAN) * (Math.sin(LEAN) - Math.sin(a));
        to = out < 0 ? y : slot - rise;
        z = -(CURVE / LEAN) * (1 - Math.cos(a));
        turn = -a;
      } else {
        to = y + LIFT;
        const over = top - to;
        if (over > 0) {
          const a = Math.min(over / ROLL, 1.75);
          to = top - ROLL * Math.sin(a);
          z = -ROLL * (1 - Math.cos(a));
          turn = a;
        }
      }
      s.style.transform = `perspective(1100px) translate3d(0,${(to - y).toFixed(1)}px,${z.toFixed(1)}px) rotateX(${turn.toFixed(3)}rad)`;
      s.style.setProperty("--dark", (Math.abs(turn) * 0.32).toFixed(3));
    });
  }

  const io = new IntersectionObserver(([e]) => {
    near = e.isIntersecting;
    wake();
  }, { rootMargin: "200px" });
  io.observe(root);
  const ro = new ResizeObserver(measure);
  ro.observe(document.body);
  window.addEventListener("scroll", wake, { passive: true });
  still.addEventListener("change", measure);
  return () => {
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("scroll", wake);
    still.removeEventListener("change", measure);
    cancelAnimationFrame(raf);
  };
}
