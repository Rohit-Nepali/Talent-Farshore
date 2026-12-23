"use client";

import { useState } from "react";
import { faqs } from "@/components/legacy/lib/data";
import { Reveal, Stagger, TextReveal } from "@/components/legacy/ui/Reveal";
import { ArrowIcon, PlusIcon } from "@/components/legacy/ui/icons";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-white py-24 lg:py-28"
      aria-label="Frequently asked questions"
    >
      <div className="mx-auto max-w-content px-6 grid lg:grid-cols-[0.9fr_1.4fr] gap-12 lg:gap-20">
        <Reveal>
          <TextReveal className="text-[32px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]">
            <span className="text-reveal-line">
              <span className="text-reveal-inner">
                Common questions from Australian founders.
              </span>
            </span>
          </TextReveal>
          <p className="mt-5 text-[15px] leading-[1.65] text-text-body">
            Something else on your mind? Our Sydney team answers on the call,
            with no obligation.
          </p>
          <a
            href="#book-call"
            className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-primary hover:text-primary-hover"
          >
            Ask us directly
            <ArrowIcon className="arrow-icon h-[14px] w-[14px]" />
          </a>
        </Reveal>
        <Stagger className="border-t border-text-strong">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            const buttonId = `faq-button-${i}`;
            const regionId = `faq-region-${i}`;
            return (
              <div key={faq.question} className="group border-b border-border">
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={open}
                  aria-controls={regionId}
                  className="w-full flex cursor-pointer items-start justify-between gap-6 py-6 text-left text-[17px] font-medium"
                  onClick={() => toggle(i)}
                >
                  {faq.question}
                  <span
                    className={`mt-1${open ? " rotate-45" : ""} text-text-muted [transition:transform_.25s_ease]`}
                  >
                    <PlusIcon />
                  </span>
                </button>
                <div
                  id={regionId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="grid [transition:grid-template-rows_.35s_cubic-bezier(.16,1,.3,1)] motion-reduce:[transition:none]"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-10 text-[15px] leading-[1.7] text-text-body">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export default Faq;
