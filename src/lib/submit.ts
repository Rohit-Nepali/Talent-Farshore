/** Sends the public forms to the API in ../server. */
export type SubmitPath = "/bookings" | "/applications";

export interface Attempt { body: string; key: string }

const TIMEOUT_MS = 10_000;
const TRIES = 3;

/** The same answers keep their key, so sending again after a lost reply never stores them twice. */
export function nextAttempt(last: Attempt | null, values: object): Attempt {
  const body = JSON.stringify(values);
  return last?.body === body ? last : { body, key: crypto.getRandomValues(new Uint32Array(4)).join("-") };
}

/** Tries again when there is no answer or a server error. Returns the last HTTP status, or 0 for no answer. */
export async function send(path: SubmitPath, attempt: Attempt): Promise<number> {
  let status = 0;
  for (let tried = 0; tried < TRIES; tried += 1) {
    if (tried > 0) await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** (tried - 1) + Math.random() * 500));
    status = await post(path, attempt);
    if (status !== 0 && status < 500) break;
  }
  return status;
}

async function post(path: SubmitPath, { body, key }: Attempt): Promise<number> {
  try {
    const response = await fetch(`/api/v1${path}`, {
      method: "POST",
      headers: { "content-type": "application/json", "idempotency-key": key },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.status;
  } catch {
    return 0;
  }
}

export function failureMessage(status: number): string {
  if (status === 429) return "We’ve had several requests from your network. Please wait 10 minutes and try again.";
  // Only the API's own validation statuses blame the answers; a 403/404 comes from whatever stands in front of it.
  if (status !== 400 && status !== 422) return "We couldn’t reach our server. Please try again.";
  return "We couldn’t accept those details. Check every answer, especially your email address and any links, then try again.";
}
