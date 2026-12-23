"use client";

import { useState } from "react";
import { useScrollFrame } from "./useScrollFrame";

/** True while the page is scrolled further than `offset` px. */
export function useScrolledPast(offset: number): boolean {
  const [past, setPast] = useState(false);
  useScrollFrame(() => setPast(window.scrollY > offset));
  return past;
}
