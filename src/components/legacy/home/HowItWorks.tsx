"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/components/legacy/lib/data";
import { TextReveal } from "@/components/legacy/ui/Reveal";
import { ArrowIcon } from "@/components/legacy/ui/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HowItWorks() {
  const stepsRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const ol = stepsRef.current;
    if (!ol) return;

    const set = (el: Element | null, d: number) => {
      if (!el) return;
      const node = el as HTMLElement;
      node.style.transitionDelay = `${d}ms`;
      node.style.setProperty("--d", `${d}ms`);
    };

    let t = 0;
    ol.querySelectorAll<HTMLElement>(".step").forEach((li) => {
      set(li.querySelector(".step-circle"), t);
      set(li.querySelector(".step-when"), t + 140);
      set(li.querySelector(".step-title"), t + 240);
      set(li.querySelector(".step-body"), t + 380);
      t += 640;
      const line = li.querySelector(".step-line");
      if (line) {
        set(line, t);
        t += 620;
      }
    });
    const total = t + 1200;

    let timeout: number | undefined;
    const play = () => {
      setPlaying(true);
      timeout = window.setTimeout(() => {
        ol.querySelectorAll<HTMLElement>(
          '[style*="transition-delay"]',
        ).forEach((el) => {
          el.style.transitionDelay = "";
        });
      }, total);
    };

    if (reduced || !("IntersectionObserver" in window)) {
      play();
      return () => {
        if (timeout !== undefined) window.clearTimeout(timeout);
      };
    }

    if (ol.getBoundingClientRect().bottom < 0) {
      play();
      return () => {
        if (timeout !== undefined) window.clearTimeout(timeout);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.bottom < 0
          ) {
            io.disconnect();
            play();
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(ol);

    return () => {
      io.disconnect();
      if (timeout !== undefined) window.clearTimeout(timeout);
    };
  }, [reduced]);

  return (
    <section
      id="how-it-works"
      className="bg-canvas border-y border-border py-24 lg:py-28"
      aria-label="How it works"
    >
      <div className="mx-auto max-w-content px-6">
        <TextReveal className="max-w-[600px] lg:mx-auto lg:text-center text-[32px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]">
          <span className="text-reveal-line">
            <span className="text-reveal-inner">
              From brief to embedded engineer in 2–3 weeks.
            </span>
          </span>
        </TextReveal>

        <ol
          id="steps"
          ref={stepsRef}
          className={`steps mt-16 grid lg:grid-cols-4${playing ? " is-playing" : ""}`}
        >
          {steps.map((step, i) => {
            const n = i + 1;
            const isLast = i === steps.length - 1;
            return (
              <li key={step.title} className="step">
                <p className="step-when">{step.when}</p>
                <div className="step-node">
                  <span className="step-circle" aria-hidden="true">
                    {n}
                  </span>
                </div>
                {!isLast && (
                  <span className="step-line" aria-hidden="true" />
                )}
                <h3 className="step-title mt-6 text-[19px] font-semibold tracking-[-0.01em]">
                  <span className="sr-only">Step {n}: </span>
                  {step.title}
                </h3>
                <p className="step-body mt-2 text-[14px] leading-[1.6] text-text-body">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
        <div className="mt-8 flex lg:mt-12 lg:justify-center">
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-primary hover:text-primary-hover"
          >
            See how it works in detail
            <ArrowIcon className="arrow-icon h-[14px] w-[14px]" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
