"use client";

/**
 * Scroll-reveal primitives ported from the source motion system
 * (js/site.js + the ".reveal/.stagger/.text-reveal" rules in globals.css):
 * elements stay hidden under `html.js` until an IntersectionObserver adds
 * `.is-visible`, then `.is-settled` drops the entrance transition so hover
 * transitions take over again. Content renders visible unless the inline
 * `js` script in app/layout.tsx has run, and that script's safety net
 * removes the class if this module never initialises.
 */

import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

declare global {
  interface Window {
    __farshoreMotionReady?: boolean;
  }
}

function markMotionReady(): void {
  window.__farshoreMotionReady = true;
}

const ENTER_MS = 1000; // entrance transition (900ms) + slack, as in the source

interface RevealOwnProps {
  className?: string;
  /** Entrance delay in ms (hero copy staggers itself this way). */
  delay?: number;
  children?: ReactNode;
}

/** Single element that rises/fades in when it enters the viewport. */
export function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  children,
}: RevealOwnProps & { as?: ElementType }) {
  const { ref, inView } = useInView<HTMLElement>();
  const [settledState, setSettledState] = useState(false);
  const reduced = useReducedMotion();
  const settled = settledState || reduced;

  useEffect(markMotionReady, []);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setTimeout(() => setSettledState(true), delay + ENTER_MS);
    return () => clearTimeout(id);
  }, [inView, reduced, delay]);

  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? " is-visible" : ""}${settled ? " is-settled" : ""} ${className}`}
      style={
        inView && !settled && delay > 0
          ? { transitionDelay: `${delay}ms` }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}

/**
 * Group whose children arrive one after another (`--i` drives the
 * per-child delay in CSS). Children must be elements; extra styles are
 * preserved.
 */
export function Stagger({
  className = "",
  id,
  role,
  children,
}: {
  className?: string;
  id?: string;
  role?: string;
  children: ReactNode;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [settledState, setSettledState] = useState(false);
  const reduced = useReducedMotion();
  const settled = settledState || reduced;
  const count = Children.count(children);

  useEffect(markMotionReady, []);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setTimeout(
      () => setSettledState(true),
      count * 80 + ENTER_MS,
    );
    return () => clearTimeout(id);
  }, [inView, reduced, count]);

  const staggered = Children.map(children, (child, i) => {
    if (!isValidElement(child)) return child;
    const style = {
      ...((child.props as { style?: CSSProperties }).style ?? {}),
      "--i": i,
    } as CSSProperties;
    return cloneElement(child, { style } as Partial<unknown> & {
      style: CSSProperties;
    });
  });

  return (
    <div
      ref={ref}
      id={id}
      role={role}
      className={`stagger${inView ? " is-visible" : ""}${settled ? " is-settled" : ""} ${className}`}
    >
      {staggered}
    </div>
  );
}

/**
 * Heading whose lines slide up inside a mask (see .text-reveal in
 * globals.css). Children are the pre-built line spans:
 * `<span className="text-reveal-line"><span className="text-reveal-inner">…`
 * Lines receive a 120ms-apart delay on reveal, as in the source.
 */
export function TextReveal({
  as: Tag = "h2",
  className = "",
  id,
  children,
}: {
  as?: ElementType;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  const [settled, setSettled] = useState(false);
  const reduced = useReducedMotion();
  const timers = useRef<number[]>([]);

  useEffect(markMotionReady, []);

  useEffect(() => {
    if (!inView) return;
    const lines = ref.current
      ? Array.from(
          ref.current.querySelectorAll<HTMLElement>(".text-reveal-inner"),
        )
      : [];
    if (!reduced) {
      lines.forEach((line, j) => {
        line.style.transitionDelay = `${j * 120}ms`;
      });
    }
    const id = window.setTimeout(
      () => {
        setSettled(true);
        lines.forEach((line) => {
          line.style.transitionDelay = "";
        });
      },
      reduced ? 0 : Math.max(0, lines.length - 1) * 120 + ENTER_MS,
    );
    timers.current.push(id);
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [inView, reduced, ref]);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal text-reveal${inView ? " is-visible" : ""}${settled ? " is-settled" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
