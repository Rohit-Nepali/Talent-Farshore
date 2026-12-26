import type { CursorPage } from "./types";

/** The API allows 60 reads a minute per endpoint, so one view reads at most this many pages. */
const MAX_READS = 5;

interface WalkOptions<T> {
  load: (cursor: string | undefined) => Promise<CursorPage<T>>;
  cursor?: string;
  /** Rows to return. Leave out for all of them. */
  limit?: number;
  keep: (row: T) => boolean;
  /** True once rows are too old to matter. The API lists newest first, so reading stops there. */
  past: (row: T) => boolean;
}

/**
 * Filters the API doesn't offer, applied by reading its pages in order.
 * `nextCursor` continues from where this stopped, including when it ran out of reads.
 */
export async function walk<T extends { id: string }>({ load, cursor, limit = Infinity, keep, past }: WalkOptions<T>): Promise<CursorPage<T>> {
  const items: T[] = [];
  let next = cursor;
  for (let read = 0; read < MAX_READS; read += 1) {
    const page = await load(next);
    for (const row of page.items) {
      if (past(row)) return { items, nextCursor: null };
      if (!keep(row)) continue;
      if (items.length === limit) return { items, nextCursor: items[limit - 1].id };
      items.push(row);
    }
    if (!page.nextCursor) return { items, nextCursor: null };
    next = page.nextCursor;
  }
  return { items, nextCursor: next ?? null };
}
