import assert from "node:assert/strict";
import { test } from "node:test";
import { remainingText } from "../public/remaining.js";

const open = { done: false };
const done = { done: true };

test("wording for the remaining count", () => {
  assert.equal(remainingText([open, open, open]), "3 tasks left");
  assert.equal(remainingText([open, done]), "Only 1 task left");
  assert.equal(remainingText([done]), "All done, nice work");
  assert.equal(remainingText([]), "All done, nice work");
});
