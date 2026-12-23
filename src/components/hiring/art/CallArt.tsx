import { Person } from "./Person";

const BARS = Array.from({ length: 21 }, (_, i) => i);

/** Someone on a call, with a moving sound wave. */
export function CallArt({ progress: p }: { progress: number }) {
  return (
    <>
      <Person x={170} y={140} color="#4736a3" scale={1.5} />
      {BARS.map((i) => {
        const height = 6 + Math.abs(Math.sin(i * 0.9 + p * 14)) * 30 * p;
        return <rect key={i} x={80 + i * 9} y={200 - height / 2} width="4" height={height} rx="2" fill="#00bfe3" />;
      })}
      <text x="170" y="265" textAnchor="middle" opacity={p}>
        20 minutes
      </text>
    </>
  );
}
