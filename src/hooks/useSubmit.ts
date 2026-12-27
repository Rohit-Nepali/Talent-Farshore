"use client";

import { useRef, useState } from "react";
import { failureMessage, nextAttempt, send, type Attempt, type SubmitPath } from "@/lib/submit";

/** Sends a public form to the API and tracks how it went. */
export function useSubmit(path: SubmitPath) {
  const attempt = useRef<Attempt | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  /** Resolves to the HTTP status. A status in `handled` shows no message, because the caller deals with it. */
  const submit = async (values: object, handled: number[] = []) => {
    attempt.current = nextAttempt(attempt.current, values);
    setError(null);
    setState("sending");
    const status = await send(path, attempt.current);
    const sent = status === 201;
    setState(sent ? "sent" : "idle");
    if (!sent && !handled.includes(status)) setError(failureMessage(status));
    return status;
  };
  return { state, error, submit };
}
