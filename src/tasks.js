export function createTaskList(initial = []) {
  const tasks = initial.map((title, index) => ({ id: index + 1, title, done: false }));

  return {
    all: () => tasks.map((task) => ({ ...task })),
    add(title) {
      const trimmed = typeof title === "string" ? title.trim() : "";
      if (!trimmed) throw new Error("Title can't be blank");
      const task = { id: tasks.length + 1, title: trimmed, done: false };
      tasks.push(task);
      return { ...task };
    },
    toggle(id) {
      const task = tasks.find((candidate) => candidate.id === id);
      if (!task) return null;
      task.done = !task.done;
      return { ...task };
    },
  };
}
