import { range } from "@/lib/motion";

const percent = (v: number, of = 100) => Math.round(v * of);

/** `status` is the live label above the scene, from the scene's progress. */
export const WORK_STEPS: { title: string; text: string; status: (p: number) => string }[] = [
  {
    title: "Screened shortlist",
    text: "We screen, you choose your top match.",
    status: (p) => (p > 0.8 ? "5 screened · 1 selected" : "Screening"),
  },
  {
    title: "Built to your blueprint",
    text: "Scope is agreed up front and built in milestones.",
    status: (p) => `${percent(range(p, 0.2, 0.85), 58)}% built`,
  },
  {
    title: "Knowledge handover",
    text: "If someone leaves, we find a replacement and help hand over.",
    status: (p) => `${percent(range(p, 0.05, 0.55))}% handover`,
  },
];
