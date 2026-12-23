import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createTaskList } from "./tasks.js";

const ASSETS = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/remaining.js": ["remaining.js", "text/javascript; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
};
const MAX_BODY_BYTES = 10_000;

function sendJson(response, status, body) {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > MAX_BODY_BYTES) throw new Error("Request is too large");
  }
  return JSON.parse(body);
}

export function createApp(tasks = createTaskList(["Water the plants", "Buy milk", "Call the bank"])) {
  return createServer(async (request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const toggle = pathname.match(/^\/api\/tasks\/(\d+)\/toggle$/);

    try {
      if (request.method === "GET" && pathname === "/api/tasks") {
        return sendJson(response, 200, tasks.all());
      }
      if (request.method === "POST" && pathname === "/api/tasks") {
        const body = await readJson(request);
        return sendJson(response, 201, tasks.add(body?.title));
      }
      if (request.method === "POST" && toggle) {
        const task = tasks.toggle(Number(toggle[1]));
        return task ? sendJson(response, 200, task) : sendJson(response, 404, { error: "Task not found" });
      }
      if (request.method === "GET" && Object.hasOwn(ASSETS, pathname)) {
        const [file, type] = ASSETS[pathname];
        const content = await readFile(new URL(`../public/${file}`, import.meta.url));
        response.writeHead(200, { "content-type": type });
        return response.end(content);
      }
      return sendJson(response, 404, { error: "Not found" });
    } catch (error) {
      return sendJson(response, 422, { error: error.message });
    }
  });
}
