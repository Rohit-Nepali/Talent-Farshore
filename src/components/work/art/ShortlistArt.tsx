import { Box } from "./Box";
import { CandidateCard } from "./CandidateCard";
import { Draw } from "./Draw";
import { Move } from "./Move";

/** Five candidates fan out; the middle one is checked and selected. */
export function ShortlistArt({ progress: p }: { progress: number }) {
  return (
    <>
      <Move progress={p} during={[0.25, 0.55]} x={56} fade={[0, 0.55]}><CandidateCard x={24} y={48} /></Move>
      <Move progress={p} during={[0.25, 0.55]} x={-56} fade={[0, 0.55]}><CandidateCard x={358} y={48} /></Move>
      <Move progress={p} during={[0.15, 0.45]} x={32} fade={[0, 0.85]}><CandidateCard x={98} y={44} /></Move>
      <Move progress={p} during={[0.15, 0.45]} x={-32} fade={[0, 0.85]}><CandidateCard x={284} y={44} /></Move>
      <Move progress={p} during={[0, 0.25]} y={14}>
        <Box at={[172, 14, 96, 144]} tone="key" r={6} />
        <Box at={[184, 26, 28, 28]} tone="key-fill" r={6} />
        <Box at={[184, 64, 56, 5]} tone="dark" />
        <Box at={[184, 75, 40, 4]} tone="soft" />
        <path d="M184 89H256" className="outline" />
        <Box at={[200, 99, 44, 4]} tone="soft" />
        <Box at={[200, 113, 36, 4]} tone="soft" />
      </Move>
      <Draw progress={p} during={[0.62, 0.74]} d="M185 101l3 3 6-6" />
      <Draw progress={p} during={[0.7, 0.82]} d="M185 115l3 3 6-6" />
      <Move progress={p} during={[0.78, 0.9]}>
        <Box at={[184, 134, 22, 10]} tone="key-line" r={5} />
        <Box at={[210, 134, 22, 10]} tone="key-line" r={5} />
        <Box at={[236, 134, 20, 10]} tone="key-line" r={5} />
      </Move>
      <Move progress={p} during={[0.55, 0.7]}>
        <path d="M164 18V8H174M266 8H276V18M276 154V164H266M174 164H164V154" className="key-line" />
      </Move>
    </>
  );
}
