/** Stands for the first page, which has no cursor. */
const START = "start";
/** The trail travels in the address and request headers, so only this many pages can be stepped back through. */
const MAX_TRAIL = 30;

/** Where a list is: the current cursor, the cursors of the pages before it, and the page number. */
export interface PagePosition {
  cursor?: string;
  trail?: string;
  page?: string;
}

/** The API only pages forward, so the address remembers the cursors already visited to offer the previous page. */
export function pagePositions({ cursor, trail, page }: PagePosition, nextCursor: string | null) {
  const visited = trail?.split(".") ?? [];
  const number = Number(page ?? 1);
  const last = visited.at(-1);
  const at = (to: string | undefined, before: string[], toNumber: number): PagePosition => ({
    cursor: to,
    trail: before.join(".") || undefined,
    page: toNumber > 1 ? String(toNumber) : undefined,
  });
  return {
    number,
    first: cursor ? at(undefined, [], 1) : null,
    previous: last ? at(last === START ? undefined : last, visited.slice(0, -1), number - 1) : null,
    next: nextCursor ? at(nextCursor, [...visited, cursor ?? START].slice(-MAX_TRAIL), number + 1) : null,
  };
}
