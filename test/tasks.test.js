import assert from "node:assert/strict";
import { test } from "node:test";
import { createTaskList } from "../src/tasks.js";

test("adds a trimmed task", () => {
  const tasks = createTaskList();
  assert.deepEqual(tasks.add("  Read  "), { id: 1, title: "Read", done: false });
});

test("rejects a blank title", () => {
  assert.throws(() => createTaskList().add("  "), /blank/);
});

test("toggles a task and returns null for an unknown one", () => {
  const tasks = createTaskList(["Read"]);
  assert.equal(tasks.toggle(1).done, true);
  assert.equal(tasks.toggle(1).done, false);
  assert.equal(tasks.toggle(9), null);
});
