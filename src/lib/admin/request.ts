/** `status` is set only when the API refused the change itself, not for 401, 429, 5xx or no answer. */
export interface AdminFailure { ok: false; message: string; status?: number }
export type AdminResult = { ok: true } | AdminFailure;

type Method = "POST" | "PUT" | "PATCH" | "DELETE";

const CSRF_COOKIE = "fs_admin_csrf";
const LOGIN_PATH = "/auth/login";
const READ_TIMEOUT_MS = 10_000;
const UNREACHABLE = "We couldn’t reach the admin service. Check your connection and try again.";

/** Leaves with a full page load, so nothing from the previous session stays in memory. */
export function leaveTo(path: "/admin" | "/admin/login" | "/admin/login?expired=1") {
  window.location.assign(path);
}

/** Not a secret from this page: the API sets it readable so it can be sent back as a header. */
function csrfToken(): string {
  const entry = document.cookie.split("; ").find((part) => part.startsWith(`${CSRF_COOKIE}=`));
  return entry ? decodeURIComponent(entry.slice(CSRF_COOKIE.length + 1)) : "";
}

/** Calls the admin API and turns its problem+json errors into a message. */
async function call(path: string, init: RequestInit): Promise<{ ok: true; response: Response } | AdminFailure> {
  let response: Response;
  try {
    response = await fetch(`/api/v1/admin${path}`, init);
  } catch {
    return { ok: false, message: UNREACHABLE };
  }
  if (response.ok) return { ok: true, response };

  if (response.status === 401 && path !== LOGIN_PATH) {
    leaveTo("/admin/login?expired=1");
    return { ok: false, message: "Your session has ended. Sign in again." };
  }
  if (response.status === 429) return { ok: false, message: "Too many attempts. Wait a minute and try again." };
  if (response.status >= 500) return { ok: false, message: UNREACHABLE };
  const problem = (await response.json().catch(() => null)) as { detail?: string } | null;
  return { ok: false, message: problem?.detail ?? "That didn’t work. Try again.", status: response.status };
}

/** Sends a change. */
export async function adminRequest(method: Method, path: string, body?: unknown): Promise<AdminResult> {
  const result = await call(path, {
    method,
    headers: { "content-type": "application/json", "x-csrf-token": csrfToken() },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return result.ok ? { ok: true } : result;
}

/** Reads data. Throws an Error whose message can be shown. */
export async function adminRead<T>(path: string, signal: AbortSignal): Promise<T> {
  const result = await call(path, { cache: "no-store", signal: AbortSignal.any([signal, AbortSignal.timeout(READ_TIMEOUT_MS)]) });
  if (!result.ok) throw new Error(result.message);
  try {
    return (await result.response.json()) as T;
  } catch {
    throw new Error(UNREACHABLE);
  }
}
