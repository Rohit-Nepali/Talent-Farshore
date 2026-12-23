import { easeOutCubic, range } from "@/lib/motion";

interface DrawProps { progress: number; during: [number, number]; d: string }

/** Scroll-driven line that draws itself. */
export function Draw({ progress, during, d }: DrawProps) {
  const t = easeOutCubic(range(progress, ...during));
  return (
    <path
      d={d}
      className="key-line"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset={1 - t}
      opacity={t ? 1 : 0}
    />
  );
}
