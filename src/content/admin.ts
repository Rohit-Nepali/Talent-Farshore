import type { AdminIconName } from "@/components/icons/AdminIcon";
import type { Tone } from "@/components/admin/ui/IconTile";
import type { ApplicationStatus, BookingStatus, PermissionKey } from "@/lib/admin/types";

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

/** Opened from the account menu, so it is not in the sidebar. */
export const PROFILE_PAGE = { label: "Your profile", href: "/admin/profile" };

export const STATUS_LABELS: Record<BookingStatus | ApplicationStatus, string> = {
  NEW: "New",
  HANDLED: "Handled",
  CANCELLED: "Cancelled",
};

interface TileStyle { icon: AdminIconName; tone: Tone }

/** How each status looks on cards and badges, and the line under its total. */
export const STATUS_STYLES: Record<BookingStatus, TileStyle & { hint: string }> = {
  NEW: { icon: "inbox", tone: "new", hint: "Waiting for a reply" },
  HANDLED: { icon: "circleCheck", tone: "done", hint: "Already dealt with" },
  CANCELLED: { icon: "circleX", tone: "off", hint: "No longer needed" },
};

export const BOOKING_STATUSES: BookingStatus[] = ["NEW", "HANDLED", "CANCELLED"];
export const APPLICATION_STATUSES: ApplicationStatus[] = ["NEW", "HANDLED"];

/** Account groups on the users page. The keys go in its address. */
export const USER_GROUPS = {
  active: { label: "Active", icon: "userCheck", tone: "done", hint: "Can sign in" },
  disabled: { label: "Disabled", icon: "userX", tone: "off", hint: "Cannot sign in" },
  recent: { label: "Added in 30 days", icon: "userPlus", tone: "new", hint: "Recently added" },
} as const;
export type UserGroup = keyof typeof USER_GROUPS;

/** The built-in roles by key, in the order they are listed. */
export const ROLE_STYLES: Record<string, TileStyle> = {
  super_admin: { icon: "crown", tone: "system" },
  admin: { icon: "roles", tone: "new" },
  inbox_manager: { icon: "inbox", tone: "new" },
};
export const CUSTOM_ROLE_STYLE: TileStyle = { icon: "userCog", tone: "done" };

/** The parts of the panel a role can open. `module` is the first half of a permission key. */
export const ROLE_AREAS: { module: string; label: string; icon: AdminIconName }[] = [
  { module: "applications", label: "Applications", icon: "applications" },
  { module: "bookings", label: "Bookings", icon: "bookings" },
  { module: "users", label: "Users", icon: "users" },
  { module: "roles", label: "Roles", icon: "roles" },
  { module: "audit", label: "Audit logs", icon: "audit" },
];

/** Every action the API logs. Green adds, blue signs in or updates, red removes or fails. */
export const AUDIT_STYLES: Record<string, TileStyle> = {
  "admin.login": { icon: "logIn", tone: "new" },
  "admin.login_failed": { icon: "shieldAlert", tone: "failed" },
  "admin.logout": { icon: "logout", tone: "off" },
  "user.created": { icon: "userPlus", tone: "done" },
  "user.updated": { icon: "userCog", tone: "new" },
  "user.password_change_failed": { icon: "shieldAlert", tone: "failed" },
  "role.created": { icon: "shieldPlus", tone: "system" },
  "role.updated": { icon: "roles", tone: "new" },
  "role.deleted": { icon: "trash", tone: "failed" },
  "application.handled": { icon: "circleCheck", tone: "new" },
  "booking.handled": { icon: "circleCheck", tone: "new" },
  "booking.cancelled": { icon: "circleX", tone: "failed" },
};
export const USER_DISABLED_STYLE: TileStyle = { icon: "userX", tone: "failed" };
export const UNKNOWN_ACTION_STYLE: TileStyle = { icon: "activity", tone: "off" };

/** Icons for the extra details the API logs, by their key. */
export const AUDIT_META_ICONS: Record<string, AdminIconName> = {
  roleKeys: "roles",
  permissionKeys: "roles",
  key: "hash",
  from: "audit",
  to: "arrowRight",
  disabled: "userX",
  passwordChanged: "lock",
  nameChanged: "pencil",
  pictureChanged: "user",
  pictureRemoved: "trash",
};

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
