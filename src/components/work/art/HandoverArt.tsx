import { Box } from "./Box";
import { Draw } from "./Draw";
import { Move } from "./Move";

/** Knowledge moves around the ring from the leaver to the replacement. */
export function HandoverArt({ progress: p }: { progress: number }) {
  return (
    <>
      <path d="M16 88H129" className="guide" />
      <path d="M311 88H424M338 83V93M366 83V93M394 83V93M422 83V93" className="outline" />
      <path d="M145.7 103.8A76 76 0 0 0 294.3 103.8M145.7 72.2A76 76 0 0 1 294.3 72.2" className="outline" />
      <Draw progress={p} during={[0.05, 0.55]} d="M145.7 72.2A76 76 0 0 1 294.3 72.2" />
      <Move progress={p} during={[0.5, 0.58]}>
        <path d="M289.1 67.2 294.3 72.2 297 65.5" className="key-line" />
      </Move>
      <Move progress={p} during={[0.15, 0.3]} fade={[0, 0.4]}><Box at={[161, 29, 10, 10]} tone="key-fill" /></Move>
      <Move progress={p} during={[0.3, 0.45]} fade={[0, 0.7]}><Box at={[215, 7, 10, 10]} tone="key-fill" /></Move>
      <Move progress={p} during={[0.45, 0.58]}><Box at={[269, 29, 10, 10]} tone="key-fill" /></Move>
      <circle cx="220" cy="88" r="44" className="outline" />
      <Box at={[194, 62, 52, 52]} tone="key" r={10} />
      <Box at={[206, 76, 28, 4]} tone="dark" />
      <Box at={[206, 85, 18, 4]} tone="soft" />
      <Box at={[206, 94, 24, 4]} tone="soft" />
      <Move progress={p} during={[0.1, 0.55]} fade={[1, 0.5]}>
        <Box at={[129, 73, 30, 30]} tone="panel" r={6} strokeDasharray="3 3" />
        <Box at={[137, 83, 14, 3]} tone="soft" />
      </Move>
      <path d="M159 88H176" className="guide" />
      <Move progress={p} during={[0.55, 0.75]} fade={[0.3, 1]}>
        <path d="M264 88H281" className="key-line" />
        <Box at={[281, 73, 30, 30]} tone="key" r={6} />
        <Box at={[289, 83, 14, 3]} tone="dark" />
        <Box at={[289, 90, 9, 3]} tone="soft" />
      </Move>
      <Draw progress={p} during={[0.72, 0.92]} d="M338 83V93M366 83V93M394 83V93M422 83V93" />
    </>
  );
}
