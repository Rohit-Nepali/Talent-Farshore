import { cssVars } from "@/lib/cssVars";

const LAYERS = [
  { color: "var(--mint)", zIndex: 49, delay: "0.56s" },
  { color: "var(--blue)", zIndex: 50, delay: "0.38s" },
  { color: "var(--violet)", zIndex: 51, delay: "0.2s" },
];

/** Three colour layers that slide up on page load. */
export function IntroWipe() {
  return LAYERS.map(({ color, zIndex, delay }) => (
    <div
      key={color}
      className="wipe"
      aria-hidden="true"
      style={{ background: color, zIndex, ...cssVars({ "--delay": delay }) }}
    />
  ));
}
