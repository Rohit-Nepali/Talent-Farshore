"use client";

import { useInView } from "@/hooks/useInView";
import { cssVars } from "@/lib/cssVars";

/** Back to front, in the logo's colours. The navy layer runs into the footer. */
const LAYERS = [
  { color: "var(--mint)", points: "0,150 250,70 560,140 980,10 1250,90 1440,40" },
  { color: "var(--cyan)", points: "0,60 210,130 520,90 860,150 1130,60 1440,130" },
  { color: "var(--blue)", points: "0,120 330,170 700,80 1010,170 1290,120 1440,90" },
  { color: "var(--violet)", points: "0,100 170,170 480,140 820,200 1190,130 1440,180" },
  { color: "var(--green)", points: "0,215 420,185 640,205 930,165 1100,200 1440,150" },
  { color: "var(--navy)", points: "0,170 280,215 610,180 960,225 1240,190 1440,215" },
];

/** Angular shoreline that rises layer by layer as the footer arrives. */
export function FooterShore() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: "0px", threshold: 0.15 });
  return (
    <div ref={ref} className={`shore ${inView ? "is-in" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none">
        {LAYERS.map(({ color, points }, index) => (
          <polygon
            key={color}
            points={`${points} 1440,241 0,241`}
            fill={color}
            style={cssVars({ "--delay": `${index * 0.09}s` })}
          />
        ))}
      </svg>
    </div>
  );
}
