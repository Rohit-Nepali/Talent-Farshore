/** A line that draws itself at the start of its scene. */
export function SceneLine({ d, color }: { d: string; color: string }) {
  return <path className="sv-draw" pathLength="1" d={d} fill="none" stroke={color} strokeWidth="3" />;
}
