import { Fragment } from "react";
import { NodeBox, NodeLabel } from "./NodeBox";
import { Scene } from "./Scene";
import { SceneLine } from "./SceneLine";
import { TravellingDot } from "./TravellingDot";

const DEPARTMENTS = [
  { label: "Finance", x: 70, y: 30 },
  { label: "HR", x: 250, y: 30 },
  { label: "Inventory", x: 70, y: 110 },
  { label: "Sales", x: 250, y: 110 },
];

/** Departments connected to one ERP hub. */
export function ErpScene() {
  return (
    <Scene index={2}>
      {DEPARTMENTS.map(({ label, x, y }, index) => (
        <Fragment key={label}>
          <SceneLine d={`M160 70L${x} ${y}`} color="#5a7291" />
          <TravellingDot path={`M160 70L${x} ${y}`} begin={index * 0.35} />
        </Fragment>
      ))}
      {DEPARTMENTS.map(({ label, x, y }) => (
        <NodeBox key={label} x={x - 42} y={y - 17} width={84} height={34} label={label} />
      ))}
      <circle cx="160" cy="70" r="30" fill="#0379c0" />
      <NodeLabel x={160} y={74} text="ERP" />
    </Scene>
  );
}
