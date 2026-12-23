"use client";

import { useSearchParams } from "next/navigation";
import { ApplyForm } from "./ApplyForm";

/** Selects the role from links such as /for-specialists?role=Python. */
export function ApplyFormPrefilled() {
  const role = useSearchParams().get("role") ?? undefined;
  return <ApplyForm key={role} role={role} />;
}
