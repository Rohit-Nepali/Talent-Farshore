import { NodeBox, NodeLabel } from "./NodeBox";
import { Scene } from "./Scene";
import { SceneLine } from "./SceneLine";
import { TravellingDot } from "./TravellingDot";

const LINKS = [
  "M54 30C100 30 100 70 134 70",
  "M54 110C100 110 100 70 134 70",
  "M186 70C220 70 220 30 262 30",
  "M186 70C220 70 220 110 262 110",
];
const NODES = [[18, 16], [18, 96], [262, 16], [262, 96]];

/** Inputs flow through an AI step into checked outputs. */
export function AiScene() {
  return (
    <Scene index={1}>
      {LINKS.map((d) => (
        <SceneLine key={d} d={d} color="#5a7291" />
      ))}
      {LINKS.map((d, index) => (
        <TravellingDot key={d} path={d} begin={index * 0.3} />
      ))}
      <rect x="134" y="44" width="52" height="52" rx="4" fill="#4736a3" stroke="#00bfe3" strokeWidth="2" />
      <NodeLabel x={160} y={74} text="AI" />
      {NODES.map(([x, y]) => (
        <NodeBox key={`${x}-${y}`} x={x} y={y} width={36} height={28} />
      ))}
      <SceneLine d="M271 30l6 6 12-12M271 110l6 6 12-12" color="#92c841" />
    </Scene>
  );
}
