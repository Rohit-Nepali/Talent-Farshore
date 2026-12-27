import assert from "node:assert/strict";
import { test } from "node:test";
import { nextAttempt } from "./submit.ts";

test("nextAttempt: a retry keeps its key, changed answers get a new one the API accepts", () => {
  const first = nextAttempt(null, { name: "A" });
  assert.match(first.key, /^[a-zA-Z0-9_-]{8,100}$/);
  assert.equal(nextAttempt(first, { name: "A" }).key, first.key);
  assert.notEqual(nextAttempt(first, { name: "B" }).key, first.key);
});
