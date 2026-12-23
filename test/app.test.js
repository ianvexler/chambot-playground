import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";

const app = createApp();
let url;

before(async () => {
  await new Promise((resolve) => app.listen(0, "127.0.0.1", resolve));
  url = `http://127.0.0.1:${app.address().port}`;
});
after(() => app.close());

test("serves the page", async () => {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Task list/);
});

test("serves the remaining-count script as JavaScript", async () => {
  const response = await fetch(`${url}/remaining.js`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /javascript/);
});

test("adds and lists tasks", async () => {
  const created = await fetch(`${url}/api/tasks`, { method: "POST", body: JSON.stringify({ title: "Read" }) });
  assert.equal(created.status, 201);
  const tasks = await (await fetch(`${url}/api/tasks`)).json();
  assert.equal(tasks.at(-1).title, "Read");
});

test("refuses a blank task and an unknown path", async () => {
  const blank = await fetch(`${url}/api/tasks`, { method: "POST", body: JSON.stringify({ title: "" }) });
  assert.equal(blank.status, 422);
  assert.equal((await fetch(`${url}/nope`)).status, 404);
});
