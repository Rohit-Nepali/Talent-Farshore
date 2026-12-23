import { cssVars } from "@/lib/cssVars";

const TERMS = ["Pay", "Shared hours", "Responsibilities"];

/** A pointer ticks off each term of the agreement. */
export function AgreementArt() {
  return (
    <>
      <rect className="ps-paper" x="79" y="21" width="272" height="178" rx="4" />
      <text className="ps-start" x="103" y="55">Work agreement</text>
      {TERMS.map((term, index) => (
        <g key={term} transform={`translate(0 ${index * 40})`}>
          <rect x="93" y="68" width="244" height="34" rx="4" fill="var(--surface)" />
          <text className="ps-start ps-term" x="108" y="90">{term}</text>
          <circle cx="315" cy="85" r="10" fill="#fff" stroke="var(--line)" />
          <g className="ps-tick" style={cssVars({ "--delay": `${index * 0.6}s` })}>
            <circle cx="315" cy="85" r="11" fill="var(--blue)" />
            <path className="ps-pen" d="M310 85l3.5 3.5 6-7" />
          </g>
        </g>
      ))}
      <path
        className="ps-pointer"
        d="M321 89l4 26 6-8 8 11 5-4-8-11 10-2z"
        fill="var(--ink)"
        stroke="#fff"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </>
  );
}
