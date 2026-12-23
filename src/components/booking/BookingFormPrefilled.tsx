"use client";

import { useSearchParams } from "next/navigation";
import { BookingForm, type BookingFormProps } from "./BookingForm";

/** Fills in the request from links such as /book?need=Build+a+product. */
export function BookingFormPrefilled(props: Omit<BookingFormProps, "need">) {
  const need = useSearchParams().get("need") ?? "";
  return <BookingForm key={need} need={need} {...props} />;
}
