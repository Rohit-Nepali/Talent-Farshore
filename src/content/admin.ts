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

/** Same limits as the API. */
export const PASSWORD_LENGTH = { min: 12, max: 200 };
