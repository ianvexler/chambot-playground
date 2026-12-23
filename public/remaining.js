export function remainingText(tasks) {
  const open = tasks.filter((task) => !task.done).length;
  if (open === 0) return "All done, nice work";
  if (open === 1) return "Only 1 task left";
  return `${open} tasks left`;
}
