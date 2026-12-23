import { HeroActions } from "./HeroActions";
import { HeroBlobs } from "./HeroBlobs";
import { HeroCopy } from "./HeroCopy";
import { HeroDots } from "./HeroDots";
import { HeroShapeLeft } from "./HeroShapeLeft";
import { HeroShapeRight } from "./HeroShapeRight";
import { WaysPanel } from "./WaysPanel";

export function Hero() {
  return (
    <div className="hero" id="top">
      <HeroBlobs />
      <HeroDots />
      <HeroShapeLeft />
      <HeroShapeRight />
      <div className="wrap">
        <HeroCopy />
        <HeroActions />
        <WaysPanel />
      </div>
    </div>
  );
}
