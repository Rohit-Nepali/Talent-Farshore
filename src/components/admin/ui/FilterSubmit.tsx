"use client";

import { useFormStatus } from "react-dom";

export function FilterSubmit() {
  const { pending } = useFormStatus();
  return <button type="submit" className="btn" disabled={pending}>{pending ? "Applying…" : "Apply"}</button>;
}
