import { Face } from "./Face";

const CANDIDATES = [-160, -80, 0, 80, 240, 320];
/** The first and last candidates share a photo; they are never on screen together. */
const PICKED_SLOT = CANDIDATES.length - 1;

/** Candidates slide past a frame, then one is picked and ticked. */
export function RecruitmentArt({ photos }: { photos: string[] }) {
  return (
    <>
      <clipPath id="recruitment-clip">
        <rect width="320" height="135" />
      </clipPath>
      <g clipPath="url(#recruitment-clip)">
        <g className="sv-row">
          <g className="sv-dim">
            {CANDIDATES.map((x, index) => (
              <Face key={x} x={x} y={72} radius={28} slot={index % PICKED_SLOT} photos={photos} />
            ))}
          </g>
          <g className="sv-pick">
            <Face x={160} y={72} radius={34} slot={PICKED_SLOT} photos={photos} />
            <g className="sv-ok">
              <circle cx="188" cy="96" r="13" fill="#92c841" />
              <path d="M182 96l4 4 8-9" fill="none" stroke="#0c192b" strokeWidth="2" />
            </g>
          </g>
        </g>
      </g>
      <path
        d="M112 36V22H130M190 22H208V36M112 112V126H130M190 126H208V112"
        fill="none"
        stroke="#4736a3"
        strokeWidth="3"
      />
    </>
  );
}
