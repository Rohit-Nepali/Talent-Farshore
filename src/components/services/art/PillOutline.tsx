import { cssVars } from "@/lib/cssVars";

export function PillOutline({ index }: { index: number }) {
  return (
    <rect
      className="sv-scene"
      style={cssVars({ "--delay": `${index * 3}s` })}
      x="17"
      y={137 + index * 52}
      width="286"
      height="46"
      rx="6"
      fill="none"
      stroke="#00bfe3"
      strokeWidth="3"
    />
  );
}
