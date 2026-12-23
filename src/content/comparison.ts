export const COMPARE_COLUMNS = ["Hiring locally (AU)", "Freelance marketplace"];

export interface CompareCell { good: boolean; text: string }
const yes = (text: string): CompareCell => ({ good: true, text });
const no = (text: string): CompareCell => ({ good: false, text });

/** Cells: Farshore, local hire, freelancer. */
export const COMPARE_ROWS: { label: string; cells: CompareCell[] }[] = [
  { label: "Monthly cost", cells: [yes("40–60% lower than an AU hire"), no("Salary + super + payroll tax"), no("Unpredictable hourly rates")] },
  { label: "Who finds & vets", cells: [yes("We source & technically screen"), no("Your team, or 15–20% recruiter fee"), no("You sift through unvetted bids")] },
  { label: "Commitment", cells: [yes("Full-time, dedicated to your team"), yes("Full-time"), no("Part-time, split across clients")] },
  { label: "Payroll, HR & leave", cells: [yes("Handled by Farshore, 1 AUD invoice"), no("Managed by your internal HR"), no("Contractor compliance risk")] },
  { label: "IP & contract", cells: [yes("Assigned to you under AU law"), yes("Standard AU employment contract"), no("Cross-border enforcement gaps")] },
  { label: "If someone leaves", cells: [yes("Replacement + handover support"), no("Restart recruitment from scratch"), no("No continuity or handover")] },
];

export const TRUST_ITEMS = [
  { icon: "shield", title: "Australian company", text: "Contract with Farshore Talent Pty Ltd" },
  { icon: "invoice", title: "One invoice in AUD", text: "Salary, payroll and HR included" },
  { icon: "document", title: "Your IP, your code", text: "Assigned to you, with confidentiality" },
  { icon: "replacement", title: "Replacement support", text: "If someone leaves, we help you backfill" },
];
