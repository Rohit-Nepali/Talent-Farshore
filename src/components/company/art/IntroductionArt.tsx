import { cssVars } from "@/lib/cssVars";
import { Portrait } from "./Portrait";

const PEOPLE = [
  { role: "Founder", place: "Sydney", photo: "/assets/about/role.svg", x: 105, offset: "-16px", angle: "-7deg" },
  { role: "Engineer", place: "Kathmandu", photo: "/assets/talent/avi.webp", x: 325, offset: "16px", angle: "7deg" },
];

/** Two people move together and a link closes between them. */
export function IntroductionArt() {
  return (
    <>
      <path className="ps-flow" d="M112 110H318" />
      {PEOPLE.map(({ role, place, photo, x, offset, angle }) => (
        <g key={role} className="ps-meet" style={cssVars({ "--offset": offset, "--angle": angle })}>
          <rect className="ps-paper" x={x - 62} y="37" width="124" height="146" rx="4" />
          <Portrait src={photo} x={x} y={85} radius={34} />
          <text x={x} y="143">{role}</text>
          <text className="ps-place" x={x} y="163">{place}</text>
        </g>
      ))}
      <g className="ps-link">
        <circle cx="215" cy="110" r="22" fill="var(--blue)" stroke="#fff" strokeWidth="4" />
        <path
          className="ps-pen"
          d="M212 114h-3a5 5 0 0 1 0-10h4m5 0h3a5 5 0 0 1 0 10h-4m-7-5h10"
          transform="rotate(-38 215 110)"
        />
      </g>
    </>
  );
}
