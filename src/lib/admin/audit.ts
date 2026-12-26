import type { AdminIconName } from "@/components/icons/AdminIcon";
import type { AuditResult } from "@/content/admin";
import type { AuditLog } from "./types";

export const LOGIN_FAILED = "admin.login_failed";

const ICONS: Record<string, AdminIconName> = {
  BookingRequest: "bookings",
  SpecialistApplication: "applications",
  AdminUser: "users",
  AdminSession: "lock",
  Role: "roles",
};

/** The API names failed actions this way. Every other action is logged only once it has gone through. */
export const auditResult = ({ action }: AuditLog): AuditResult => (action.endsWith("_failed") ? "failed" : "succeeded");

export const auditIcon = (log: AuditLog): AdminIconName =>
  auditResult(log) === "failed" ? "warning" : (ICONS[log.targetType] ?? "audit");
