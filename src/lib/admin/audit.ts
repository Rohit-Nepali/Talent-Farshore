import { AUDIT_STYLES, UNKNOWN_ACTION_STYLE, USER_DISABLED_STYLE, type AuditResult } from "@/content/admin";
import type { AuditLog } from "./types";

export const LOGIN_FAILED = "admin.login_failed";

/** The API names failed actions this way. Every other action is logged only once it has gone through. */
export const auditResult = ({ action }: AuditLog): AuditResult => (action.endsWith("_failed") ? "failed" : "succeeded");

/** Disabling an account is logged as an update to it, so only the details tell them apart. */
export const auditStyle = ({ action, meta }: AuditLog) =>
  action === "user.updated" && meta?.disabled === true ? USER_DISABLED_STYLE : (AUDIT_STYLES[action] ?? UNKNOWN_ACTION_STYLE);
