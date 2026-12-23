import { useCountTo } from "@/hooks/useCountTo";
import { HOURS_COUNT_MS } from "@/lib/motion";

/** Counts in whole hours to the new overlap, then shows it exactly. */
export function HoursTotal({ hours }: { hours: number }) {
  const value = useCountTo(hours, HOURS_COUNT_MS);
  return (
    <b className="hours-total">{Number(value.toFixed(value === hours ? 2 : 0))} hrs together</b>
  );
}
