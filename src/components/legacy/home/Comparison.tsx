import { compareRows } from "@/components/legacy/lib/data";
import { Reveal, Stagger, TextReveal } from "@/components/legacy/ui/Reveal";
import { ArrowIcon, CheckIcon, CloseIcon } from "@/components/legacy/ui/icons";

function CellContent({ text, good }: { text: string; good: boolean }) {
  return (
    <span className="flex gap-2.5">
      {good ? (
        <CheckIcon className="mt-[3px] h-4 w-4 shrink-0 text-success" />
      ) : (
        <CloseIcon className="mt-[3px] h-4 w-4 shrink-0 text-error" />
      )}
      <span className="sr-only">{good ? "Yes: " : "No: "}</span>
      <span>{text}</span>
    </span>
  );
}

export function Comparison() {
  return (
    <section
      id="compare"
      className="bg-white py-24 lg:py-28"
      aria-labelledby="compare-heading"
    >
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[.08em] text-primary">
            Why Farshore
          </p>
          <TextReveal
            id="compare-heading"
            className="mt-3 max-w-[680px] text-[32px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]"
          >
            <span className="text-reveal-line">
              <span className="text-reveal-inner">
                How we compare to hiring locally or using a marketplace.
              </span>
            </span>
          </TextReveal>
        </Reveal>

        <Reveal
          as="div"
          className="-mx-6 mt-12 overflow-x-auto px-6"
        >
          <div
            className="relative min-w-[780px] text-[14px]"
            role="table"
            aria-labelledby="compare-heading"
          >
            <div
              className="grid grid-cols-[1fr_1.25fr_1fr_1fr]"
              role="row"
            >
              <div className="p-4" role="columnheader">
                <span className="sr-only">Topic</span>
              </div>
              <div
                className="flex items-center gap-2.5 rounded-t-xl border border-b-0 border-blue-100 bg-blue-100 px-5 py-5 text-[15px] font-semibold text-text-strong"
                role="columnheader"
              >
                <span
                  className="h-2 w-2 rounded-full bg-primary"
                  aria-hidden="true"
                />
                Farshore Talent
              </div>
              <div
                className="flex items-end px-5 py-5 text-[13px] font-medium text-text-body"
                role="columnheader"
              >
                Hiring locally (AU)
              </div>
              <div
                className="flex items-end px-5 py-5 text-[13px] font-medium text-text-body"
                role="columnheader"
              >
                Freelance marketplace
              </div>
            </div>
            <Stagger id="compare-rows" role="rowgroup">
              {compareRows.map(([topic, farshore, local, marketplace, marks]) => (
                <div
                  key={topic}
                  className="grid grid-cols-[1fr_1.25fr_1fr_1fr]"
                  role="row"
                >
                  <div
                    className="border-b border-border px-4 py-5 font-medium text-text-strong"
                    role="rowheader"
                  >
                    {topic}
                  </div>
                  <div
                    className="border-x border-b border-blue-100 bg-blue-50 px-5 py-5 text-text-strong"
                    role="cell"
                  >
                    <CellContent text={farshore} good={marks[0]} />
                  </div>
                  <div
                    className="border-b border-border px-5 py-5 text-text-body"
                    role="cell"
                  >
                    <CellContent text={local} good={marks[1]} />
                  </div>
                  <div
                    className="border-b border-border px-5 py-5 text-text-body"
                    role="cell"
                  >
                    <CellContent text={marketplace} good={marks[2]} />
                  </div>
                </div>
              ))}
            </Stagger>
            <div className="grid grid-cols-[1fr_1.25fr_1fr_1fr]">
              <div />
              <div className="rounded-b-xl border-x border-b border-blue-100 bg-blue-50 px-5 pb-7 pt-6">
                <a
                  href="#book-call"
                  className="btn inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[14px] font-medium text-white hover:bg-primary-hover"
                >
                  Book a free 20-min call
                  <ArrowIcon className="arrow-icon h-[14px] w-[14px]" />
                </a>
              </div>
              <div />
              <div />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Comparison;
