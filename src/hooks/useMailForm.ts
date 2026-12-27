"use client";

/** A field name, used as its label, and the answer. */
export type MailEntry = [label: string, value: string];

export const mailEntries = (form: HTMLFormElement) =>
  [...new FormData(form)].map(([label, value]): MailEntry => [label, String(value)]);
