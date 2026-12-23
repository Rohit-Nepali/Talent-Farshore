import { clamp01 } from "@/lib/motion";
import { Person } from "./Person";
import { Tick } from "./Tick";

/** One of three candidates steps forward and is chosen. */
export function InterviewArt({ progress: p }: { progress: number }) {
  return (
    <>
      <Person x={75} y={160} color="#8aa0b8" />
      <Person x={325} y={160} color="#8aa0b8" />
      <Person x={200} y={160 - 25 * p} color="#4736a3" scale={1 + p * 0.5} />
      <circle cx="200" cy="265" r={20 * p} fill="#92c84133" />
      <Tick x={190} y={263} progress={clamp01(p * 2 - 1)} />
    </>
  );
}
