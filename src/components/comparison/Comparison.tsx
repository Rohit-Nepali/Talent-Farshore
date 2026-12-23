import { Reveal } from "@/components/ui/Reveal";
import { CompareTable } from "./CompareTable";
import { TrustStrip } from "./TrustStrip";

export function Comparison() {
  return (
    <section id="why">
      <div className="wrap">
        <Reveal as="h2">Farshore, <span className="text-accent">a local hire or a freelancer?</span></Reveal>
        <Reveal className="compare-scroll">
          <CompareTable />
        </Reveal>
        <TrustStrip />
      </div>
    </section>
  );
}
