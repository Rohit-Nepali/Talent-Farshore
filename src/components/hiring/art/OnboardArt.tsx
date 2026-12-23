import { Person } from "./Person";

const PILL = { width: 84, height: 30 };

/** The team gathers while contract, payroll and HR circle around it. */
export function OnboardArt({ progress: p }: { progress: number }) {
  return (
    <>
      <Person x={200} y={150} color="#4736a3" scale={1.4} />
      <Person x={145} y={175} color="#8aa0b8" scale={p} />
      <Person x={255} y={175} color="#8aa0b8" scale={p} />
      {["Contract", "Payroll", "HR"].map((label, index) => {
        const angle = index * 2.094 - 1.57 + p * 2.094;
        const x = 200 + 120 * Math.cos(angle);
        const y = 150 + 120 * Math.sin(angle);
        return (
          <g key={label} transform={`translate(${x} ${y})`}>
            <rect x={-PILL.width / 2} y={-PILL.height / 2} {...PILL} rx={PILL.height / 2} fill="#0c192b" />
            <text textAnchor="middle" dominantBaseline="central" fill="#fff">{label}</text>
          </g>
        );
      })}
    </>
  );
}
