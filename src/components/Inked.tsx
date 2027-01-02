/** A line of type that inks in word by word as you scroll to it (`.inked` in globals.css). */
export default function Inked({ text }: { text: string }) {
  return (
    <span className="inked">
      {text.split(" ").map((word, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties}>
          {word}{" "}
        </span>
      ))}
    </span>
  );
}
