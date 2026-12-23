import { cssVars } from "@/lib/cssVars";

const BLOBS = [
  { box: { width: 240, height: 280, left: -160, top: "42%" }, color: "#14305a", x: "40px", y: "30px" },
  { box: { width: 260, height: 170, right: -110, top: "16%" }, color: "#2a2670", x: "-50px", y: "30px" },
  { box: { width: 200, height: 260, right: -140, bottom: -60 }, color: "#0b4a78", x: "-35px", y: "-40px" },
];

/** Slowly drifting colour blocks at the hero's edges. */
export function HeroBlobs() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      {BLOBS.map(({ box, color, x, y }) => (
        <i
          key={color}
          className="hero-blob"
          style={{ ...box, background: color, ...cssVars({ "--x": x, "--y": y }) }}
        />
      ))}
    </div>
  );
}
