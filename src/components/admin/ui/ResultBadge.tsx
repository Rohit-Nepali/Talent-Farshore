import { AUDIT_RESULTS, type AuditResult } from "@/content/admin";
import { StatusBadge } from "./StatusBadge";

/** Whether an audited action went through. */
export function ResultBadge({ result }: { result: AuditResult }) {
  const failed = result === "failed";
  return <StatusBadge tone={failed ? "failed" : "done"} icon={failed ? "circleX" : "circleCheck"}>{AUDIT_RESULTS[result]}</StatusBadge>;
}
