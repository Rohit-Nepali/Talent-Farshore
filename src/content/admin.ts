import type { AdminIconName } from "@/components/icons/AdminIcon";
import type { ApplicationStatus, Booking, BookingStatus, PermissionKey } from "@/lib/admin/types";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: AdminIconName;
  /** Null when every signed-in admin may open it. */
  permission: PermissionKey | null;
}

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: "dashboard", permission: null },
  { label: "Bookings", href: "/admin/bookings", icon: "bookings", permission: "bookings.read" },
  { label: "Applications", href: "/admin/applications", icon: "applications", permission: "applications.read" },
  { label: "Users", href: "/admin/users", icon: "users", permission: "users.read" },
  { label: "Roles & permissions", href: "/admin/roles", icon: "roles", permission: "roles.read" },
  { label: "Audit logs", href: "/admin/audit-logs", icon: "audit", permission: "audit.read" },
];

export const STATUS_LABELS: Record<BookingStatus | ApplicationStatus, string> = {
  NEW: "New",
  HANDLED: "Handled",
  CANCELLED: "Cancelled",
};

export const BOOKING_STATUSES: BookingStatus[] = ["NEW", "HANDLED", "CANCELLED"];
export const APPLICATION_STATUSES: ApplicationStatus[] = ["NEW", "HANDLED"];

export const TEAM_SIZE_LABELS: Record<Booking["teamSize"], string> = {
  ONE_TO_TEN: "1–10 staff",
  ELEVEN_TO_FIFTY: "11–50 staff",
  FIFTY_ONE_TO_TWO_HUNDRED: "51–200 staff",
  OVER_TWO_HUNDRED: "200+ staff",
};

export const START_LABELS: Record<Booking["startPref"], string> = {
  ASAP: "As soon as possible",
  ONE_TWO_MONTHS: "Within 1–2 months",
  EXPLORING: "Just exploring options",
};

/** Account groups on the users page. The keys go in its address. */
export const USER_GROUPS = { active: "Active", disabled: "Disabled", recent: "Added in 30 days" } as const;
export type UserGroup = keyof typeof USER_GROUPS;

export const AUDIT_RESULTS = { succeeded: "Succeeded", failed: "Failed" } as const;
export type AuditResult = keyof typeof AUDIT_RESULTS;

/** Periods for the activity chart, split into columns of `size` days. The keys go in the dashboard's address. */
export const CHART_RANGES = {
  "7d": { label: "7 days", size: 1, runs: 7 },
  "30d": { label: "30 days", size: 1, runs: 30 },
  "12w": { label: "12 weeks", size: 7, runs: 12 },
} as const;
export type ChartRange = keyof typeof CHART_RANGES;

/** Same limits as the API. */
export const PASSWORD_LENGTH = { min: 12, max: 200 };
