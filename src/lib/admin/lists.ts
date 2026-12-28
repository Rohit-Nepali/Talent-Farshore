import { matches, sydneyDay } from "./format";
import { hrefWith, type ListFilters } from "./listFilters";
import { adminRead } from "./request";
import type { CursorPage } from "./types";
import { walk } from "./walk";

/** Rows shown on a page unless a list asks for fewer, and rows read at a time when filtering (the API's maximum). */
const PAGE_SIZE = 50;
const READ_SIZE = 100;

interface Row { id: string; createdAt: string }

const reader = <T>(path: string, signal: AbortSignal, limit: number, status?: string) => (cursor?: string) =>
  adminRead<CursorPage<T>>(hrefWith(path, { limit: String(limit), status, cursor }), signal);

/** One page of a list. The API filters by status; the search text, dates and `keep` are applied here. */
export function readList<T extends Row>(
  path: string,
  { status, q, from, to, cursor }: ListFilters,
  texts: (row: T) => (string | null)[],
  signal: AbortSignal,
  keep?: (row: T) => boolean,
  pageSize = PAGE_SIZE,
): Promise<CursorPage<T>> {
  if (!q && !from && !to && !keep) return reader<T>(path, signal, pageSize, status)(cursor);
  return walk<T>({
    load: reader<T>(path, signal, READ_SIZE, status),
    cursor,
    limit: pageSize,
    keep: (row) => (!to || sydneyDay(row.createdAt) <= to) && (!keep || keep(row)) && matches(q ?? "", ...texts(row)),
    past: (row) => from !== undefined && sydneyDay(row.createdAt) < from,
  });
}

/** Everything received since a Sydney day. `nextCursor` is set when there was more than one view may read. */
export const readSince = <T extends Row>(path: string, day: string, signal: AbortSignal, keep: (row: T) => boolean = () => true) =>
  walk<T>({ load: reader<T>(path, signal, READ_SIZE), keep, past: (row) => sydneyDay(row.createdAt) < day });
