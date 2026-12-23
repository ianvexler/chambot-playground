import { remainingText } from "/remaining.js";

const remaining = document.querySelector("#remaining");
const list = document.querySelector("#tasks");
const form = document.querySelector("#new-task");
const error = document.querySelector("#error");

function renderTask(task) {
  const item = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.addEventListener("change", async () => {
    await fetch(`/api/tasks/${task.id}/toggle`, { method: "POST" });
    await refresh();
  });
  label.append(checkbox, task.title);
  item.classList.toggle("done", task.done);
  item.append(label);
  return item;
}

async function refresh() {
  const tasks = await (await fetch("/api/tasks")).json();
  list.replaceChildren(...tasks.map(renderTask));
  remaining.textContent = remainingText(tasks);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: form.elements.title.value }),
  });
  error.textContent = response.ok ? "" : (await response.json()).error;
  if (response.ok) form.reset();
  await refresh();
});

await refresh();
