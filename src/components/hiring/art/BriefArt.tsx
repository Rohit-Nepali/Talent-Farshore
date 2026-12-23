import { clamp01 } from "@/lib/motion";
import { Tick } from "./Tick";

/** The brief is filled in and ticked off line by line. */
export function BriefArt({ progress }: { progress: number }) {
  return ["Role", "Hours", "Monthly rate"].map((label, index) => {
    const done = clamp01(progress * 3 - index);
    const y = 110 + index * 55;
    return (
      <g key={label}>
        <text x="125" y={y}>{label}</text>
        <rect x="125" y={y + 10} width={110 * done} height="8" fill="#8bdcd3" />
        <Tick x={255} y={y} progress={done} />
      </g>
    );
  });
}
