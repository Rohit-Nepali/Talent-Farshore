import { cssVars } from "@/lib/cssVars";

const COLORS = [
  { background: "#f1e8fd", dot: "#7a3fbf" },
  { background: "#e3f0fd", dot: "#1f6fc4" },
  { background: "#e2f6ec", dot: "#1f7a55" },
];

export function ServicePill({ text, index, still }: { text: string; index: number; still: boolean }) {
  const y = 160 + index * 52;
  const { background, dot } = COLORS[index];
  return (
    <g className={still ? undefined : "sv-pill"} style={cssVars({ "--delay": `${index * 0.4}s` })}>
      <rect x="20" y={y - 20} width="280" height="40" rx="4" fill={background} />
      <circle cx="42" cy={y} r="9" fill={dot} />
      <path d={`M38 ${y}l3 3 6-6`} stroke="#fff" strokeWidth="2" fill="none" />
      <text x="62" y={y} dominantBaseline="central" fontSize="10" fontWeight="500" fill="#0c192b">
        {text}
      </text>
    </g>
  );
}
