import { AiScene } from "./AiScene";
import { AppScene } from "./AppScene";
import { ErpScene } from "./ErpScene";
import { PillOutline } from "./PillOutline";

/** Three scenes in turn, each outlining the pill it illustrates. */
export function DevelopmentArt() {
  return (
    <>
      <AppScene />
      <AiScene />
      <ErpScene />
      <PillOutline index={0} />
      <PillOutline index={1} />
      <PillOutline index={2} />
    </>
  );
}
