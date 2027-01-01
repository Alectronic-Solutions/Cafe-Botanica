/** Shadows of a real palm or branch (photographs, src/app/light) moving on the linen as if by a window. */
export default function Leaves({ kind = "palm", side = "left" }: { kind?: "palm" | "branch"; side?: "left" | "right" }) {
  return (
    <div aria-hidden className={`leaves leaves--${kind} leaves--${side}`}>
      <span />
      <span />
    </div>
  );
}
