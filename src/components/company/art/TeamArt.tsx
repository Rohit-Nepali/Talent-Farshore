import { cssVars } from "@/lib/cssVars";
import { Portrait } from "./Portrait";

const MEMBERS = [
  { role: "Developer", photo: "/assets/talent/kushal.webp", x: 79 },
  { role: "Designer", photo: "/assets/talent/yanish.webp", x: 215 },
  { role: "QA Engineer", photo: "/assets/talent/praharsha.webp", x: 351 },
];

/** Three people join a project team one after another. */
export function TeamArt() {
  return (
    <>
      <path className="ps-route" d="M215 57V107M215 82H79V107M215 82H351V107" />
      <rect x="138" y="20" width="154" height="44" rx="4" fill="var(--blue)" />
      <text x="215" y="48" style={{ fill: "#fff" }}>Project team</text>
      {MEMBERS.map(({ role, photo, x }, index) => (
        <g key={role} className="ps-member" style={cssVars({ "--delay": `${index * 0.5}s` })}>
          <circle className="ps-paper" cx={x} cy="136" r="35" />
          <Portrait src={photo} x={x} y={136} radius={31} />
          <circle cx={x + 24} cy="157" r="7" fill="var(--green)" stroke="#fff" strokeWidth="3" />
          <text x={x} y="195">{role}</text>
        </g>
      ))}
    </>
  );
}
