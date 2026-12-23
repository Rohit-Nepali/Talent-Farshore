export type BookingStep = "time" | "details" | "send" | "done";

/** The chosen start (a timestamp), or null when we should suggest times by email. */
export type CallTime = number | null;
