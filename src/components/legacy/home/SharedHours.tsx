import { trustItems } from "@/components/legacy/lib/data";
import { Reveal, Stagger, TextReveal } from "@/components/legacy/ui/Reveal";
import { Counter } from "@/components/legacy/ui/Counter";

const trustItemClasses = [
  "py-8 pr-6 lg:border-r border-border",
  "py-8 lg:px-6 lg:border-r border-border",
  "py-8 pr-6 lg:px-6 lg:border-r border-t lg:border-t-0 border-border",
  "py-8 lg:pl-6 border-t lg:border-t-0 border-border",
];

export function SharedHours() {
  return (
    <section
      id="hours"
      className="border-b border-border bg-white"
      aria-labelledby="hours-title"
    >
      <div className="mx-auto max-w-content px-6 py-20 lg:py-24">
        <TextReveal
          id="hours-title"
          className="mb-8 max-w-[600px] text-[32px] lg:mb-14 lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]"
        >
          <span className="text-reveal-line">
            <span className="text-reveal-inner">
              Your engineer works while you work.
            </span>
          </span>
        </TextReveal>
        <Reveal as="div">
          <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-[48px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-primary">
                <Counter value={7.5} decimals={1} /> hours
              </p>
              <p className="mt-3 max-w-[300px] text-[15px] leading-[1.55] text-text-body">
                of shared working time each day between your team and your
                engineer.
              </p>
            </div>
            <div className="relative mt-6 space-y-5 lg:mt-0">
              <div
                className="pointer-events-none absolute -top-3 bottom-6 left-[126px] right-0 sm:left-[186px]"
                aria-hidden="true"
              >
                <div
                  className="ov-band absolute inset-y-0 border-x border-dashed border-primary/40 bg-primary/[.05]"
                  style={{ left: "28.57%", width: "53.57%" }}
                >
                  <span className="absolute -top-5 left-0 font-mono text-[10.5px] text-primary whitespace-nowrap">
                    Shared hours
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-[110px_1fr] sm:grid-cols-[170px_1fr] items-center gap-4">
                <span className="text-[14px] text-text-body">
                  Your team, Sydney
                </span>
                <div className="relative h-2 bg-[#E3E8EE]/70">
                  <div
                    className="ov-bar absolute inset-y-0 bg-blue-300"
                    style={{ left: "21.43%", width: "60.71%" }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-[110px_1fr] sm:grid-cols-[170px_1fr] items-center gap-4">
                <span className="text-[14px] text-text-body">
                  Engineer, Kathmandu
                </span>
                <div className="relative h-2 bg-[#E3E8EE]/70">
                  <div
                    className="ov-bar is-second absolute inset-y-0 bg-primary"
                    style={{ left: "28.57%", width: "57.14%" }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-[110px_1fr] sm:grid-cols-[170px_1fr] gap-4">
                <span className="font-mono text-[11px] text-text-muted sm:invisible">
                  AEST
                </span>
                <div className="relative h-4 font-mono text-[11px] text-text-muted">
                  <span className="absolute" style={{ left: "0%" }}>
                    6am
                  </span>
                  <span
                    className="absolute -translate-x-1/2"
                    style={{ left: "21.43%" }}
                  >
                    9am
                  </span>
                  <span
                    className="absolute -translate-x-1/2"
                    style={{ left: "42.86%" }}
                  >
                    12pm
                  </span>
                  <span
                    className="absolute -translate-x-1/2"
                    style={{ left: "64.29%" }}
                  >
                    3pm
                  </span>
                  <span
                    className="absolute -translate-x-1/2"
                    style={{ left: "85.71%" }}
                  >
                    6pm
                  </span>
                  <span className="absolute right-0 hidden sm:inline">
                    AEST
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <section
        className="border-t border-border bg-white"
        aria-label="Key guarantees"
      >
        <Stagger className="mx-auto max-w-content px-6 grid grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, i) => (
            <div key={item.title} className={trustItemClasses[i]}>
              <p className="text-[15px] font-semibold">{item.title}</p>
              <p className="mt-1 text-[14px] text-text-body">{item.body}</p>
            </div>
          ))}
        </Stagger>
      </section>
    </section>
  );
}

export default SharedHours;
