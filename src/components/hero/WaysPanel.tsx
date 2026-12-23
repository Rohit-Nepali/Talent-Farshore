import { WAYS } from "@/content/services";
import { cssVars } from "@/lib/cssVars";
import { WayCard } from "./WayCard";
import { Reveal } from "../ui/Reveal";

export function WaysPanel() {
  return (
    <div className="ways enter" style={cssVars({ "--delay": "1.7s" })}>
      <Reveal as="h3">Three ways to build your team</Reveal>
      <div className="ways-grid">
        <span className="ways-line" aria-hidden="true">
          <b />
        </span>
        {WAYS.map((way, index) => (
          <WayCard key={way.id} way={way} index={index} />
        ))}
      </div>
    </div>
  );
}
