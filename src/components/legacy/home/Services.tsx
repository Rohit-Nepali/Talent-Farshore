"use client";

/**
 * Services tabs, ported from the source's SERVICES TABS behaviour: three
 * tabs drive one panel (visual + intro + points + CTA). Selecting a tab
 * fades the panel out (.is-out, 200ms), swaps the content, then fades it
 * back in; reduced motion swaps immediately. The initial service comes
 * from the `svc` query param or a farshore:select-service event.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import { services, type ServiceVisual } from "@/components/legacy/lib/data";
import {
  dispatchPrefillRole,
  onFarshoreEvent,
  SELECT_SERVICE_EVENT,
} from "@/components/legacy/lib/events";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Reveal, TextReveal } from "@/components/legacy/ui/Reveal";
import { ArrowIcon } from "@/components/legacy/ui/icons";
import {
  DeliveryVisual,
  InvoiceVisual,
  ShortlistVisual,
} from "./ServiceVisuals";

const VISUALS: Record<ServiceVisual, ComponentType> = {
  shortlist: ShortlistVisual,
  invoice: InvoiceVisual,
  delivery: DeliveryVisual,
};

export function Services() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [enteredFor, setEnteredFor] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);
  /* The latest requested tab (lags `active` by the 200ms fade-out), so
     rapid keyboard steps and repeat clicks resolve against the pending
     target, as the source's svcIndex did. */
  const requestedRef = useRef(0);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  const select = useCallback((index: number, focus = false) => {
    if (index < 0 || index >= services.length) return;
    if (index === requestedRef.current) return;
    requestedRef.current = index;
    if (focus) tabRefs.current[index]?.focus({ preventScroll: true });
    window.clearTimeout(timeoutRef.current);
    if (reducedRef.current) {
      setActive(index);
      setLeaving(false);
      return;
    }
    setLeaving(true);
    timeoutRef.current = window.setTimeout(() => {
      setActive(index);
      setLeaving(false);
    }, 200);
  }, []);

  /* Indicator: width + translateX of the active tab, written straight to
     the span's style on mount, on active change, on resize and once
     webfonts settle. */
  useEffect(() => {
    const measure = () => {
      const indicator = indicatorRef.current;
      const tab = tabRefs.current[active];
      if (!indicator || !tab) return;
      indicator.style.width = `${tab.offsetWidth}px`;
      indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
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
  }, [active]);

  /* Points rows re-enter (double rAF) whenever the panel content swaps;
     `enteredFor` records which service has entered, so a swap reads as
     not-ready until its frames land (and reduced motion is instant). */
  useEffect(() => {
    if (reduced) return;
    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => setEnteredFor(active));
    });
    return () => {
      cancelAnimationFrame(outerFrame);
      if (innerFrame) cancelAnimationFrame(innerFrame);
    };
  }, [active, reduced]);
  const pointsReady = reduced || enteredFor === active;

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  /* Initial tab from ?svc=<n> (service 0 is already rendered directly),
     then farshore:select-service events from nav/footer. */
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("svc");
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isInteger(parsed) && services[parsed]) {
        select(parsed);
      }
    }
    return onFarshoreEvent<number>(SELECT_SERVICE_EVENT, (index) =>
      select(index),
    );
  }, [select]);

  const handleTabListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const current = requestedRef.current;
    const next =
      event.key === "ArrowRight"
        ? (current + 1) % services.length
        : (current + services.length - 1) % services.length;
    select(next, true);
  };

  const service = services[active];
  const Visual = VISUALS[service.visual];

  return (
    <section
      id="services"
      className="bg-white py-24 lg:py-28"
      aria-label="Services"
    >
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <TextReveal
            as="h2"
            id="svc-heading"
            className="max-w-[560px] text-[32px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]"
          >
            <span className="text-reveal-inner">
              Three ways we help Australian teams scale.
            </span>
          </TextReveal>

          <Reveal
            as="div"
            className="relative inline-flex max-w-full self-start overflow-x-auto lg:max-w-none lg:shrink-0 lg:overflow-visible lg:self-auto rounded-lg border border-border bg-white p-1"
          >
            <span
              ref={indicatorRef}
              className="seg-indicator absolute left-0 top-1 bottom-1 rounded-md bg-primary [transition:transform_.35s_cubic-bezier(.16,1,.3,1),width_.35s_cubic-bezier(.16,1,.3,1)] motion-reduce:[transition:none]"
              aria-hidden="true"
            ></span>
            <div
              role="tablist"
              aria-label="Services"
              id="svc-tabs"
              className="flex"
              onKeyDown={handleTabListKeyDown}
            >
              {services.map((item, i) => (
                <button
                  key={item.label}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  className="seg-btn relative z-10 h-10 whitespace-nowrap rounded-md px-4 sm:px-5 text-[14px] font-medium text-text-body transition-colors aria-selected:text-white"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="svc-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => select(i)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div
          id="svc-panel"
          role="tabpanel"
          className={`mt-14 grid grid-cols-[minmax(0,1fr)] [transition:opacity_.35s_ease,transform_.35s_cubic-bezier(.16,1,.3,1)] [&.is-out]:opacity-0 [&.is-out]:translate-y-2 motion-reduce:[transition:none] gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 items-start${leaving ? " is-out" : ""}`}
        >
          <div
            id="svc-visual"
            className="rounded-lg bg-canvas border border-border p-6 sm:p-10 min-h-[420px] flex items-center justify-center"
          >
            <Visual key={active} />
          </div>
          <div>
            <p
              id="svc-intro"
              className="text-[18px] leading-[1.6] text-text-body"
            >
              {service.intro}
            </p>
            <ol id="svc-points" className="mt-8 space-y-3">
              {service.points.map((point, n) => (
                <li
                  key={point}
                  className="vig-row flex gap-4 rounded-lg px-6 py-5 text-[16px] font-medium leading-[1.45]"
                  style={{
                    backgroundColor: service.tint,
                    transitionDelay: `${80 + n * 80}ms`,
                    opacity: pointsReady ? 1 : 0,
                    transform: pointsReady ? "none" : "translateY(6px)",
                  }}
                >
                  <span className="text-[14px] font-semibold text-primary tabular-nums">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
            <a
              id="svc-cta"
              href="#book-call"
              className="btn mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-[15px] font-medium text-white hover:bg-primary-hover"
              onClick={() => dispatchPrefillRole(service.prefill)}
            >
              <span id="svc-cta-label">{service.cta}</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
