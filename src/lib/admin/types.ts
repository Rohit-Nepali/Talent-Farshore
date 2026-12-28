import type { START_TIMES, TEAM_SIZES } from "@/content/booking";

/** Shapes returned by the NestJS admin API (server/src/admin). Dates arrive as ISO strings. */

/** Keys the UI checks. The backend enforces them; see server/src/admin/permissions.ts. */
export type PermissionKey =
  | "bookings.read"
  | "bookings.update"
  | "bookings.cancel"
  | "applications.read"
  | "applications.update"
  | "users.read"
  | "users.create"
  | "users.update"
  | "roles.read"
  | "roles.manage"
  | "audit.read";

export interface RoleName { key: string; name: string }

interface AdminProfile {
  /** Null when they haven't set one. */
  name: string | null;
  /** Changes with the picture. Null when there is none. */
  avatarVersion: number | null;
}

export interface AdminSession {
  user: { id: string; email: string; roles: RoleName[] } & AdminProfile;
  permissions: string[];
}

export interface CursorPage<T> { items: T[]; nextCursor: string | null }

export type BookingStatus = "NEW" | "HANDLED" | "CANCELLED";
export type ApplicationStatus = "NEW" | "HANDLED";

export interface Booking {
  id: string;
  name: string;
  email: string;
  company: string;
  teamSize: keyof typeof TEAM_SIZES;
  need: string;
  startPref: keyof typeof START_TIMES;
  /** Null when the visitor asked for times by email. */
  slotStart: string | null;
  timeZone: string;
  status: BookingStatus;
  createdAt: string;
  handledAt: string | null;
  cancelledAt: string | null;
}

export interface Application {
  id: string;
  name: string;
  email: string;
  role: string;
  profileUrl: string;
  status: ApplicationStatus;
  createdAt: string;
  handledAt: string | null;
}

export interface AdminUser extends AdminProfile {
  id: string;
  email: string;
  disabledAt: string | null;
  createdAt: string;
  roles: RoleName[];
}

export interface Role {
  id: string;
  key: string;
  name: string;
  description: string | null;
  isSystem: boolean;
  permissionKeys: string[];
  userCount: number;
}

export interface AuditLog {
  id: string;
  actorId: string | null;
  actorEmail: string | null;
  actorName: string | null;
  actorAvatarVersion: number | null;
  action: string;
  targetType: string;
  targetId: string | null;
  meta: Record<string, unknown> | null;
  createdAt: string;
}

export interface OverviewCounts {
  bookings: { new: number; handled: number; cancelled: number } | null;
  applications: { new: number; handled: number } | null;
}

export type NotificationGroup = "bookings" | "applications";
/** New submissions, and how many of them this admin hasn't read. A group is null when they may not read it. */
export type Notifications = Record<NotificationGroup, { waiting: number; unread: number } | null> & { asOf: string };

/** Query string of a page. A repeated key arrives as an array. */
export type ListParams = Record<string, string | string[] | undefined>;
