export function remainingText(tasks) {
  const open = tasks.filter((task) => !task.done).length;
  if (open === 0) return "All done, nice work";
  return `${open} ${open === 1 ? "task" : "tasks"} left`;
}
