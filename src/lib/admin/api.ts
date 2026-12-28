import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { AdminSession, OverviewCounts, PermissionKey } from "./types";

/** Server-side reads: the session, and sections not yet reading in the browser. Everything else goes through request.ts. */
const API_ORIGIN = process.env.API_ORIGIN ?? "http://localhost:8000";
const SESSION_COOKIE = "fs_admin_session";
const TIMEOUT_MS = 10_000;

export async function adminGet<T>(path: string): Promise<T> {
  const session = (await cookies()).get(SESSION_COOKIE);
  if (!session) redirect("/admin/login");

  const forwardedFor = (await headers()).get("x-forwarded-for");
  const response = await fetch(`${API_ORIGIN}/api/v1/admin${path}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      cookie: `${SESSION_COOKIE}=${session.value}`,
      ...(forwardedFor ? { "x-forwarded-for": forwardedFor } : {}),
    },
  });
  if (response.status === 401) redirect("/admin/login?expired=1");
  if (!response.ok) throw new Error(`Admin API returned ${response.status} for ${path}`);
  return response.json() as Promise<T>;
}

/** The signed-in admin, read once per request. */
export const getSession = cache(async (): Promise<AdminSession> => {
  const { user, permissions } = await adminGet<AdminSession>("/auth/me");
  return { user, permissions };
});

export const getOverview = cache(() => adminGet<OverviewCounts>("/overview"));

export const can = (session: AdminSession, permission: PermissionKey) => session.permissions.includes(permission);
