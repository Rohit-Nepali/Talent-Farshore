"use client";

/**
 * Product-style vignettes for the Services panel, ported from the source's
 * visualShortlist/visualInvoice/visualDelivery renderers. Rows keep the
 * source's staggered entrance: each visual holds a `ready` flag flipped
 * after a double rAF on mount (visible immediately under reduced motion),
 * and `.vig-row` in globals.css supplies the transition.
 */

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { profiles } from "@/components/legacy/lib/data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CheckIcon } from "@/components/legacy/ui/icons";

/** Double-rAF entrance flag shared by the three visuals. */
function useVisualReady(): boolean {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(reduced);

  useEffect(() => {
    if (reduced) return;
    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(outerFrame);
      if (innerFrame) cancelAnimationFrame(innerFrame);
    };
  }, [reduced]);

  // Reduced motion renders visible immediately, without the rAF entrance.
  return reduced || ready;
}

function rowStyle(ready: boolean, delay: number): CSSProperties {
  return {
    opacity: ready ? 1 : 0,
    transform: ready ? "none" : "translateY(6px)",
    transitionDelay: `${delay}ms`,
  };
}

export function ShortlistVisual() {
  const ready = useVisualReady();
  const shortlistProfiles = profiles.slice(0, 4);

  return (
    <div className="w-full max-w-[440px] rounded-lg border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <p className="text-[12px] text-text-muted">Sample shortlist</p>
          <p className="text-[15px] font-semibold">Vetted specialists</p>
        </div>
        <p className="text-[12px] text-text-muted">7–10 business days</p>
      </div>
      <ul>
        {shortlistProfiles.map((profile, i) => (
          <li
            key={profile.id}
            className={`vig-row flex items-center gap-4 px-5 py-4 ${i < shortlistProfiles.length - 1 ? "border-b border-border" : ""}`}
            style={rowStyle(ready, 120 + i * 90)}
          >
            <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-md">
              <Image
                src={profile.photo}
                alt=""
                fill
                sizes="44px"
                className="object-cover object-top"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold">
                {profile.name}
              </p>
              <p className="truncate text-[13px] text-text-muted">
                {profile.role}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="flex items-center justify-end gap-1.5 text-[12px] text-success">
                <CheckIcon className="h-4 w-4 text-success" />
                Screened
              </span>
              <span className="mt-0.5 block text-[12px] text-text-muted tabular-nums">
                {profile.years} yrs exp.
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-border bg-canvas px-5 py-3 text-[12px] text-text-body">
        Technical &amp; English screening completed. You choose who to
        interview.
      </div>
    </div>
  );
}

const invoiceRows: [string, string][] = [
  ["Dedicated full-time specialist", "Your team"],
  ["Contracts and onboarding", "Included"],
  ["Payroll, tax and statutory benefits", "Included"],
  ["Leave and ongoing HR support", "Included"],
  ["Replacement guarantee", "Included"],
];

export function InvoiceVisual() {
  const ready = useVisualReady();

  return (
    <div className="w-full max-w-[440px] rounded-lg border border-border bg-white">
      <div className="flex items-start justify-between border-b border-border px-5 py-4">
        <div>
          <p className="text-[15px] font-semibold">Farshore Talent Pty Ltd</p>
          <p className="text-[12px] text-text-muted">North Sydney NSW 2060</p>
        </div>
        <div className="text-right">
          <p className="text-[12px] text-text-muted">Monthly invoice</p>
          <p className="text-[15px] font-semibold">AUD</p>
        </div>
      </div>
      <ul className="text-[14px]">
        {invoiceRows.map(([label, value], i) => (
          <li
            key={label}
            className="vig-row flex items-center justify-between px-5 py-3.5 border-b border-border"
            style={rowStyle(ready, 120 + i * 70)}
          >
            <span>{label}</span>
            <span className="text-text-muted">{value}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between px-5 py-4">
        <span className="text-[14px] font-semibold">
          One invoice, one currency
        </span>
        <span className="text-[12px] text-text-muted">
          No FX or offshore admin
        </span>
      </div>
    </div>
  );
}

const deliveryRows: [string, string, string][] = [
  ["Scope", "Requirements and acceptance criteria agreed", "Done"],
  ["Build", "Committed to your repository", "In progress"],
  ["Test", "Tested against your requirements", "Next"],
  ["Handover", "Documentation and team walkthrough", "Next"],
];

export function DeliveryVisual() {
  const ready = useVisualReady();

  return (
    <div className="w-full max-w-[440px] rounded-lg border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <p className="text-[12px] text-text-muted">Example delivery plan</p>
          <p className="text-[15px] font-semibold">
            AI document-processing feature
          </p>
        </div>
        <p className="text-[12px] text-text-muted">Milestones</p>
      </div>
      <ol>
        {deliveryRows.map(([title, body, status], i) => (
          <li
            key={title}
            className={`vig-row grid grid-cols-[22px_1fr_auto] items-start gap-3 px-5 py-4 ${i < 3 ? "border-b border-border" : ""}`}
            style={rowStyle(ready, 120 + i * 90)}
          >
            <span
              className={`mt-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full ${status === "Done" ? "bg-success" : status === "In progress" ? "border-2 border-primary" : "border border-border"}`}
            >
              {status === "Done" ? (
                <CheckIcon className="h-2.5 w-2.5 text-white" />
              ) : null}
            </span>
            <div>
              <p className="text-[14px] font-semibold">{title}</p>
              <p className="text-[13px] text-text-muted">{body}</p>
            </div>
            <span
              className={`text-[12px] ${status === "In progress" ? "text-primary font-medium" : "text-text-muted"}`}
            >
              {status}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
