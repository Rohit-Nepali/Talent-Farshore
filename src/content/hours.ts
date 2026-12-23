export const CITIES = ["Sydney", "Melbourne", "Brisbane", "Adelaide", "Perth"] as const;
export type City = (typeof CITIES)[number];

export type HoursMode = "australian" | "hybrid" | "nepal";

export const HOURS_MODES: { id: HoursMode; label: string; note: string }[] = [
  { id: "australian", label: "Australian hours", note: "Your specialist works your full business day." },
  { id: "hybrid", label: "Hybrid overlap", note: "Your specialist starts early in Nepal and shares part of your day." },
  { id: "nepal", label: "Nepal hours", note: "Your specialist works a regular Kathmandu day and shares your afternoon." },
];
