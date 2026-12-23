"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/content/links";

/** A field name, used as its label, and the answer. */
export type MailEntry = [label: string, value: string];

export const mailEntries = (form: HTMLFormElement) =>
  [...new FormData(form)].map(([label, value]): MailEntry => [label, String(value)]);

/**
 * Opens the visitor's email app with the answers filled in. There is no
 * backend yet: to add one, replace the mailto below with a request.
 */
export function openMail(subject: string, entries: MailEntry[]) {
  const body = entries.map(([label, value]) => `${label}: ${value}`).join("\r\n");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Submits a form by email. */
export function useMailForm(subject: string) {
  const [opened, setOpened] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openMail(subject, mailEntries(event.currentTarget));
    setOpened(true);
  };
  return { opened, onSubmit };
}
