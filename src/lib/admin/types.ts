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

export interface AdminSession {
  user: { id: string; email: string; roles: RoleName[] };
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
  teamSize: "ONE_TO_TEN" | "ELEVEN_TO_FIFTY" | "FIFTY_ONE_TO_TWO_HUNDRED" | "OVER_TWO_HUNDRED";
  need: string;
  startPref: "ASAP" | "ONE_TWO_MONTHS" | "EXPLORING";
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

export interface AdminUser {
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

/** Query string of the list pages. A repeated key arrives as an array. */
export interface ListParams { status?: string | string[]; cursor?: string | string[] }
