"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cssVars } from "@/lib/cssVars";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Seconds. */
  delay?: number;
}

/** Fades and slides its content in the first time it is scrolled into view. */
export function Reveal({ children, as: Tag = "div", className = "", id, delay = 0 }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: "0px", threshold: 0.1 });
  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={cssVars({ "--delay": `${delay}s` })}
    >
      {children}
    </Tag>
  );
}
