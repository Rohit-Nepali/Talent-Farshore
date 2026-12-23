import { hiringOutline } from "@/lib/hiringShapes";
import { HIRING, range, smoothstep } from "@/lib/motion";
import { BriefArt } from "./art/BriefArt";
import { CallArt } from "./art/CallArt";
import { FunnelArt } from "./art/FunnelArt";
import { InterviewArt } from "./art/InterviewArt";
import { OnboardArt } from "./art/OnboardArt";

const ART = [CallArt, BriefArt, FunnelArt, InterviewArt, OnboardArt];

interface HiringArtProps { step: number; progress: number; entry: number; still: boolean }

/** Static sources: public/assets/illustrations/hiring/ */
export function HiringArt({ step, progress, entry, still }: HiringArtProps) {
  const Art = ART[step];
  const blend = still ? 1 : smoothstep(range(progress, ...HIRING.morph));
  // The onboarding labels ride on the circle, so there the outline goes underneath them.
  const outlineBehind = Art === OnboardArt;
  const outline = (
    <path
      d={hiringOutline(step, blend)}
      fill="none"
      stroke="#0379c0"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset={step || still ? 0 : 1 - entry}
    />
  );
  return (
    <svg className="hiring-art" viewBox="0 0 400 300" aria-hidden="true">
      {outlineBehind && outline}
      <g opacity={still ? 1 : range(progress, ...HIRING.fadeIn)}>
        <Art progress={still ? 1 : range(progress, ...HIRING.scene)} />
      </g>
      {!outlineBehind && outline}
    </svg>
  );
}
