import assert from "node:assert/strict";
import { test } from "node:test";
import { failureMessage, nextAttempt } from "./submit.ts";

test("nextAttempt: a retry keeps its key, changed answers get a new one the API accepts", () => {
  const first = nextAttempt(null, { name: "A" });
  assert.match(first.key, /^[a-zA-Z0-9_-]{8,100}$/);
  assert.equal(nextAttempt(first, { name: "A" }).key, first.key);
  assert.notEqual(nextAttempt(first, { name: "B" }).key, first.key);
});

test("failureMessage: only the API's validation statuses blame the answers", () => {
  for (const status of [400, 422]) assert.match(failureMessage(status), /accept those details/);
  for (const status of [0, 403, 404, 502]) assert.match(failureMessage(status), /reach our server/);
  assert.match(failureMessage(429), /wait 10 minutes/);
});
