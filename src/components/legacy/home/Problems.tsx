"use client";

/**
 * Scroll-pinned story, ported from the source's PROBLEMS section: on tall
 * desktop viewports (.is-pinned — sticky frame plus a runway of scroll)
 * progress picks the active problem; elsewhere the same content renders as
 * the stacked mobile list. Either way the panels/tabs below are driven by
 * `problems` in @/components/legacy/lib/data. The section/card/panel classes are styled by
 * the .problems rules in globals.css.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { problems, type Problem } from "@/components/legacy/lib/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInView } from "@/hooks/useInView";
import { TextReveal } from "@/components/legacy/ui/Reveal";
import { ArrowIcon } from "@/components/legacy/ui/icons";

/** The solution body shared by a desktop panel and a mobile card (the
 *  source's solutionBody template, lines 1635-1642). */
function SolutionBody({ problem }: { problem: Problem }) {
  return (
    <>
      <div className="prob-art aspect-[440/176]">
        {/* eslint-disable-next-line @next/next/no-img-element -- local SVG art, served as-is as in the source */}
        <img
          className="block h-full w-full"
          src={problem.art}
          alt={problem.alt}
          width={440}
          height={176}
          decoding="async"
        />
      </div>
      <div className="prob-copy flex flex-1 flex-col">
        <p className="mt-7 text-[26px] xl:text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-balance">
          {problem.title}
        </p>
        <p className="mt-4 mb-8 max-w-[460px] text-[15px] leading-[1.65] text-blue-200/80">
          {problem.body}
        </p>
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-5">
          <span className="text-[13px] text-blue-200/70">{problem.meta}</span>
          <a
            href="#book-call"
            className="inline-flex shrink-0 items-center gap-2 text-[14px] font-medium text-white hover:text-blue-300"
          >
            Talk to us <ArrowIcon className="arrow-icon h-[14px] w-[14px]" />
          </a>
        </div>
      </div>
    </>
  );
}

/** One stacked-list entry; the card reveals itself (threshold 0.22, as in
 *  the source observer) when scrolled into view. */
function MobileCard({ problem }: { problem: Problem }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.22 });

  return (
    <li>
      <p className="text-[13px] font-medium text-text-muted">
        {problem.label}
      </p>
      <p className="mt-1.5 text-[20px] font-medium leading-[1.3] tracking-[-0.01em]">
        “{problem.quote}”
      </p>
      <div
        ref={ref}
        className={`prob-mobile-card mt-5 rounded-xl bg-navy p-6 sm:p-8 text-white${inView ? " is-visible" : ""}`}
      >
        <SolutionBody problem={problem} />
      </div>
    </li>
  );
}

export function Problems() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const pinnedRef = useRef(false);
  const seekToRef = useRef<number | null>(null);
  const seekTimerRef = useRef<number | undefined>(undefined);

  /* Scroll progress through the runway picks the step. While a tab click
     is smooth-scrolling us to its step (seekTo set), intermediate steps
     are skipped until the target step is reached. */
  const stepFromScroll = useCallback(() => {
    const section = sectionRef.current;
    if (!section || !pinnedRef.current) return;
    const runway = section.offsetHeight - window.innerHeight;
    const progress =
      runway > 0
        ? Math.min(
            1,
            Math.max(0, -section.getBoundingClientRect().top / runway),
          )
        : 0;
    const index = Math.min(
      problems.length - 1,
      Math.floor(progress * problems.length),
    );
    const seekTo = seekToRef.current;
    if (seekTo !== null) {
      if (index !== seekTo) return;
      seekToRef.current = null;
    }
    setActive(index);
  }, []);

  /* Indicator: measured from the active tab and written straight to the
     span's style, on mount, on active/pinned change, on resize and once
     webfonts settle. */
  useEffect(() => {
    const measure = () => {
      const indicator = indicatorRef.current;
      const tab = tabRefs.current[active];
      if (!indicator || !tab) return;
      indicator.style.height = `${tab.offsetHeight}px`;
      indicator.style.transform = `translateY(${tab.offsetTop}px)`;
    };
    measure();
    window.addEventListener("resize", measure);
    let cancelled = false;
    void document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });
    return () => {
      cancelled = true;
      window.removeEventListener("resize", measure);
    };
  }, [active, pinned]);

  /* Pin mode: native position:sticky inside a taller section (see the
     .problems.is-pinned rules); no wheel handling. */
  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (min-height: 720px)",
    );
    const applyPinMode = () => {
      pinnedRef.current = query.matches;
      setPinned(query.matches);
      if (query.matches) stepFromScroll();
    };
    applyPinMode();
    query.addEventListener("change", applyPinMode);
    return () => query.removeEventListener("change", applyPinMode);
  }, [stepFromScroll]);

  /* rAF-batched scroll stepping while pinned (plus resize, as in the
     source). Runs once on entering pinned mode so the step matches the
     re-laid-out runway. */
  useEffect(() => {
    if (!pinned) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        stepFromScroll();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    stepFromScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned, stepFromScroll]);

  useEffect(
    () => () => {
      window.clearTimeout(seekTimerRef.current);
    },
    [],
  );

  const goToProblem = (index: number, focus = false) => {
    if (focus) tabRefs.current[index]?.focus({ preventScroll: true });
    if (!pinnedRef.current) {
      setActive(index);
      return;
    }
    const section = sectionRef.current;
    if (!section) {
      setActive(index);
      return;
    }
    const runway = section.offsetHeight - window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const target = sectionTop + (runway * (index + 0.5)) / problems.length;
    seekToRef.current = index;
    window.clearTimeout(seekTimerRef.current);
    seekTimerRef.current = window.setTimeout(() => {
      seekToRef.current = null; // safety if the scroll is interrupted
      stepFromScroll();
    }, 1200);
    setActive(index);
    window.scrollTo({
      top: target,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const handleTabListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = problems.length - 1;
    let target: number;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        target = active + 1;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        target = active - 1;
        break;
      case "Home":
        target = 0;
        break;
      case "End":
        target = last;
        break;
      default:
        return;
    }
    // Tablist keys move between tabs (WAI-ARIA pattern), not the page.
    event.preventDefault();
    goToProblem(Math.min(last, Math.max(0, target)), true);
  };

  return (
    <section
      ref={sectionRef}
      id="problems"
      className={`problems bg-canvas py-24 lg:py-28${pinned ? " is-pinned" : ""}`}
      aria-label="Problems we solve"
    >
      <div className="prob-sticky">
        <div className="mx-auto w-full max-w-content px-6">
          <div className="prob-layout">
            <div className="prob-lead">
              <TextReveal
                as="h2"
                id="problems-heading"
                className="max-w-[640px] text-balance text-[32px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]"
              >
                <span className="text-reveal-line">
                  <span className="text-reveal-inner">
                    Four hiring problems.
                  </span>
                </span>
                <span className="text-reveal-line mt-2">
                  <span className="text-reveal-inner">
                    One partner that solves them.
                  </span>
                </span>
              </TextReveal>

              <div
                className="prob-desktop relative mt-10 flex flex-col"
                role="tablist"
                aria-label="Hiring problems"
                aria-orientation="vertical"
                id="problem-tabs"
                onKeyDown={handleTabListKeyDown}
              >
                <span
                  ref={indicatorRef}
                  className="problem-indicator absolute inset-x-0 top-0 z-0 bg-white border-l-2 border-l-primary [box-shadow:0_1px_2px_rgba(11,25,43,0.04)] [transition:transform_.5s_cubic-bezier(.16,1,.3,1),height_.5s_cubic-bezier(.16,1,.3,1)] motion-reduce:[transition:none]"
                  aria-hidden="true"
                ></span>
                {problems.map((problem, i) => (
                  <button
                    key={problem.label}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    className="problem-tab group relative z-[1] text-left px-6 py-5"
                    role="tab"
                    id={`problem-tab-${i}`}
                    aria-controls={`problem-panel-${i}`}
                    aria-selected={i === active}
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => goToProblem(i)}
                  >
                    <span className="tab-index text-[13px] font-medium text-text-muted group-aria-selected:text-primary">
                      {problem.label}
                    </span>
                    <span className="tab-quote mt-1.5 block text-[18px] font-medium tracking-[-0.01em] text-text-muted [transition:color_.3s_ease] group-hover:text-text-strong group-aria-selected:text-text-strong">
                      “{problem.quote}”
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="prob-desktop prob-card rounded-xl bg-navy text-white p-8 xl:p-10">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-medium text-blue-300">
                  With Farshore
                </p>
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span
                    id="problem-count"
                    className="text-[13px] tabular-nums text-blue-200/70"
                  >
                    {`${active + 1} of ${problems.length}`}
                  </span>
                  <span className="flex gap-1">
                    {problems.map((problem, j) => (
                      <span
                        key={problem.label}
                        className={`prob-step block h-0.5 w-3.5 rounded-[1px] bg-[rgba(156,207,238,0.22)] [transition:background-color_.3s_ease] [&.is-on]:bg-blue-400 motion-reduce:[transition:none]${j <= active ? " is-on" : ""}`}
                      ></span>
                    ))}
                  </span>
                </div>
              </div>
              <div id="problem-panels" className="mt-6 grid">
                {problems.map((problem, i) => {
                  const isActive = i === active;
                  return (
                    <div
                      key={problem.label}
                      className={`prob-panel${isActive ? " is-active" : ""}`}
                      role="tabpanel"
                      id={`problem-panel-${i}`}
                      aria-labelledby={`problem-tab-${i}`}
                      inert={!isActive}
                    >
                      <SolutionBody problem={problem} />
                    </div>
                  );
                })}
              </div>
            </div>

            <ol
              id="problem-stack"
              className="prob-stack mt-10 space-y-12 lg:max-w-[640px]"
            >
              {problems.map((problem) => (
                <MobileCard key={problem.label} problem={problem} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
