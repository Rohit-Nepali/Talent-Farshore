import assert from "node:assert/strict";
import { test } from "node:test";
import { axisTicks, countByRun, shiftDay } from "./days.ts";
import { pagePositions } from "./paging.ts";
import { passwordErrors } from "./passwordErrors.ts";
import { adminRead } from "./request.ts";
import { walk } from "./walk.ts";

/** A pretend API over rows 1…total, newest (1) first, `size` to a page. */
const api = (total, size) => {
  const rows = Array.from({ length: total }, (_, index) => ({ id: String(index + 1) }));
  return async (cursor) => {
    const start = cursor ? Number(cursor) : 0;
    const items = rows.slice(start, start + size);
    return { items, nextCursor: start + size < total ? items.at(-1).id : null };
  };
};
const ids = ({ items }) => items.map(({ id }) => Number(id));
const never = () => false;
const even = ({ id }) => Number(id) % 2 === 0;

test("walk: paging through a filter returns every match once", async () => {
  const load = api(47, 5);
  const seen = [];
  let cursor;
  do {
    const page = await walk({ load, cursor, limit: 4, keep: even, past: never });
    seen.push(...ids(page));
    cursor = page.nextCursor;
  } while (cursor);
  assert.deepEqual(seen, Array.from({ length: 23 }, (_, index) => (index + 1) * 2));
});

test("walk: no next page when the last match fills the limit", async () => {
  assert.deepEqual(await walk({ load: api(5, 5), limit: 2, keep: even, past: never }), { items: [{ id: "2" }, { id: "4" }], nextCursor: null });
});

test("walk: stops at old rows, and hands over a cursor when out of reads", async () => {
  assert.deepEqual(ids(await walk({ load: api(50, 5), keep: () => true, past: ({ id }) => Number(id) > 7 })), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(await walk({ load: api(50, 5), limit: 3, keep: never, past: never }), { items: [], nextCursor: "25" });
});

test("days: shifting crosses months, and runs count only their own days", () => {
  assert.equal(shiftDay("2026-03-01", -1), "2026-02-28");
  assert.deepEqual(countByRun(["2026-01-01", "2026-01-07", "2026-01-08", "2025-12-31", "2026-01-15"], "2026-01-01", 7, 2), [2, 1]);
});

test("axis: whole-number marks that reach the largest value", () => {
  assert.deepEqual(axisTicks(0), [0, 1]);
  assert.deepEqual(axisTicks(3), [0, 1, 2, 3]);
  assert.deepEqual(axisTicks(9), [0, 5, 10]);
  assert.deepEqual(axisTicks(37), [0, 10, 20, 30, 40]);
});

test("paging: previous retraces next, for as far as the address remembers", () => {
  const first = {};
  const second = pagePositions(first, "a").next;
  const third = pagePositions(second, "b").next;
  assert.deepEqual(third, { cursor: "b", trail: "start.a", page: "3" });
  assert.deepEqual(pagePositions(third, null).previous, second);
  assert.equal(pagePositions(second, null).previous.cursor, undefined);
  assert.equal(pagePositions(first, null).previous, null);

  let position = first;
  for (let page = 2; page <= 40; page += 1) position = pagePositions(position, `c${page}`).next;
  while (pagePositions(position, null).previous) position = pagePositions(position, null).previous;
  assert.deepEqual(position, { cursor: "c10", trail: undefined, page: "10" });
  assert.equal(pagePositions(position, null).first.cursor, undefined);
});

test("adminRead: returns the data, or throws a message to show", async (t) => {
  const { signal } = new AbortController();
  const answer = (status, body) => t.mock.method(globalThis, "fetch", async () => new Response(body, { status }));
  const visited = [];
  globalThis.window = { location: { assign: (path) => visited.push(path) } };
  t.after(() => delete globalThis.window);

  answer(200, '{"items":[1]}');
  assert.deepEqual(await adminRead("/users", signal), { items: [1] });
  answer(403, '{"detail":"Missing permission"}');
  await assert.rejects(adminRead("/users", signal), { message: "Missing permission" });
  answer(429, "");
  await assert.rejects(adminRead("/users", signal), /Wait a minute/);
  answer(200, "not json");
  await assert.rejects(adminRead("/users", signal), /couldn’t reach/);
  assert.deepEqual(visited, []);
  answer(401, "");
  await assert.rejects(adminRead("/users", signal), /session has ended/);
  assert.deepEqual(visited, ["/admin/login?expired=1"]);
});

test("passwordErrors: names every field to fix, and none for a good change", () => {
  const limits = { min: 12, max: 200 };
  const good = "a long new password";
  const fields = (current, next, repeat) => Object.keys(passwordErrors({ current, next, repeat }, limits));
  assert.deepEqual(fields("", "", ""), ["current", "next", "repeat"]);
  assert.deepEqual(fields("old", "short", "short"), ["next"]);
  assert.deepEqual(fields(good, good, good), ["next"]);
  assert.deepEqual(fields("old", good, "other"), ["repeat"]);
  assert.deepEqual(fields("old", good, good), []);
});
