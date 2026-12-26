import type { ListParams } from "./types";

const PAGE_SIZE = 50;

/** Reads a list page's address, ignoring statuses the API doesn't know. */
export function listQuery<Status extends string>(params: ListParams, statuses: Status[]) {
  const status = statuses.find((value) => value === params.status);
  const cursor = typeof params.cursor === "string" ? params.cursor : undefined;
  const query = new URLSearchParams({ limit: String(PAGE_SIZE) });
  if (status) query.set("status", status);
  if (cursor) query.set("cursor", cursor);
  return { status, cursor, query };
}
