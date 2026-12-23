import { Face } from "./Face";

const TEAM = [55, 125, 195];

/** A fourth person joins a team of three and their progress bar fills. */
export function AugmentationArt({ photos }: { photos: string[] }) {
  return (
    <>
      <path className="sv-line" pathLength="1" d="M55 62H265" stroke="#8bdcd3" strokeWidth="3" />
      {TEAM.map((x, index) => (
        <Face key={x} x={x} y={62} radius={28} slot={7 + index} photos={photos} />
      ))}
      <circle cx="265" cy="62" r="30" fill="none" stroke="#8bdcd3" strokeDasharray="4 6" />
      <circle className="sv-ring" cx="265" cy="62" r="30" fill="none" stroke="#fff" strokeWidth="2" />
      <g className="sv-join">
        <Face x={265} y={62} radius={30} slot={10} photos={photos} />
      </g>
      <path d="M30 118H82M94 118H146M158 118H210" stroke="#8bdcd3" strokeWidth="7" />
      <path d="M222 118H290" stroke="#2f2475" strokeWidth="7" />
      <path className="sv-bar" d="M222 118H290" stroke="#92c841" strokeWidth="7" />
    </>
  );
}
