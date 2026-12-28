import { isDay } from "./days";
import type { ListParams } from "./types";

export interface ListFilters<Status extends string = string> {
  status?: Status;
  q?: string;
  /** Sydney days, both included. */
  from?: string;
  to?: string;
  cursor?: string;
  /** The cursors of the pages before this one, and its number. Only the pager reads them. */
  trail?: string;
  page?: string;
}

/** One value from the address. Empty fields and repeated keys count as not set. */
export const param = (params: ListParams, key: string) => {
  const value = params[key];
  return typeof value === "string" ? value.trim() || undefined : undefined;
};

/** The value if it is one of `options`, so a mistyped address is ignored. */
export const oneOf = <T extends string>(options: readonly T[], value: string | undefined) => options.find((option) => option === value);

/** Reads a list page's address. */
export function listFilters<Status extends string>(params: ListParams, statuses: readonly Status[]): ListFilters<Status> {
  const day = (key: string) => {
    const value = param(params, key);
    return value && isDay(value) ? value : undefined;
  };
  const page = param(params, "page");
  return {
    status: oneOf(statuses, param(params, "status")),
    q: param(params, "q"),
    from: day("from"),
    to: day("to"),
    cursor: param(params, "cursor"),
    trail: param(params, "trail"),
    page: page && /^[1-9]\d{0,5}$/.test(page) ? page : undefined,
  };
}

export function hrefWith(path: string, params: Record<string, string | undefined>) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) query.set(key, value);
  return query.size ? `${path}?${query}` : path;
}
