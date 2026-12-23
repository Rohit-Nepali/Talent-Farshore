import { clamp01 } from "@/lib/motion";

const DOTS = Array.from({ length: 15 }, (_, i) => i);

/** Fifteen candidates fall into the funnel and three come out. */
export function FunnelArt({ progress }: { progress: number }) {
  return DOTS.map((i) => {
    const chosen = i % 5 === 2;
    const fall = clamp01(progress * 1.8 - i * 0.05);
    const startX = 90 + i * 16;
    const shift = chosen ? (120 + i * 8 - startX) * clamp01(fall * 1.6 - 0.3) : 0;
    const y = 15 + fall * (chosen ? 270 - (i - 2) * 4 : 75 + (i % 3) * 14);
    return (
      <circle
        key={i}
        cx={startX + shift}
        cy={chosen && fall === 1 ? 290 : y}
        r="7"
        fill={chosen ? "#2f9e6e" : "#8aa0b8"}
        opacity={chosen ? 1 : 1 - fall * 0.7}
      />
    );
  });
}
