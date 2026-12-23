import { WORK_STEPS } from "@/content/work";
import { BuildArt } from "./art/BuildArt";
import { HandoverArt } from "./art/HandoverArt";
import { ShortlistArt } from "./art/ShortlistArt";

const ART = [ShortlistArt, BuildArt, HandoverArt];

/** Static sources: public/assets/illustrations/work/ */
export function WorkScene({ active, progress }: { active: number; progress: number }) {
  const Art = ART[active];
  return (
    <div className="work-scene">
      <div className="work-status">
        <span>Illustrative</span>
        <b>{WORK_STEPS[active].status(progress)}</b>
      </div>
      <svg className="work-art" viewBox="0 0 440 176" aria-hidden="true">
        <Art progress={progress} />
      </svg>
    </div>
  );
}
