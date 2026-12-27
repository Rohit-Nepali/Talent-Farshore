"use client";

import { useFormStatus } from "react-dom";
import { Button } from "./Button";

export function FilterSubmit() {
  const { pending } = useFormStatus();
  return <Button type="submit" icon="filter" label="Apply" loading={pending} />;
}
