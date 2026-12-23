import { cssVars } from "@/lib/cssVars";

export function HeroCopy() {
  return (
    <>
      <p className="hero-eyebrow enter" style={cssVars({ "--delay": "0.9s" })}>
        Vetted tech talent from Nepal for Australian teams
      </p>
      <h1>
        <span>
          <b style={cssVars({ "--delay": "1s" })}>Build your tech team.</b>
        </span>
        <span>
          <b style={cssVars({ "--delay": "1.15s" })}>Without the Australian price tag.</b>
        </span>
      </h1>
      <div className="hero-underline" />
      <p className="hero-lead enter" style={cssVars({ "--delay": "1.35s" })}>
        We recruit them and run their payroll and employment, so you can focus on growing your company.
      </p>
    </>
  );
}
