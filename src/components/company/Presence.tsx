import { Reveal } from "@/components/ui/Reveal";
import { COMPANY_NAME, OFFICE } from "@/content/company";
import { REPLY_TIME } from "@/content/contact";
import { CONTACT_EMAIL } from "@/content/links";
import { OfficeStatus } from "./OfficeStatus";
import { RouteMap } from "./RouteMap";

export function Presence() {
  return (
    <section id="presence" aria-labelledby="presence-heading">
      <div className="wrap presence">
        <Reveal className="presence-copy">
          <h2 id="presence-heading">Based in <span className="text-accent">Sydney</span>, working with Nepal</h2>
          <p className="muted">
            Farshore Talent is an Australian business. Your contract, invoices and account team are all
            here in Sydney.
          </p>
          <dl>
            <div><dt>Registered in Australia</dt><dd>{COMPANY_NAME}</dd></div>
            <div><dt>{OFFICE.days}, {OFFICE.hours}</dt><dd><OfficeStatus /></dd></div>
            <div>
              <dt><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dt>
              <dd>We reply within {REPLY_TIME}</dd>
            </div>
          </dl>
          <a className="btn btn-outline" href={OFFICE.mapUrl} target="_blank" rel="noopener">View on map</a>
        </Reveal>
        <RouteMap />
      </div>
    </section>
  );
}
