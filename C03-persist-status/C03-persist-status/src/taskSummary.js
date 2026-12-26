export function taskSummary(tasks) {
  const done = tasks.filter((task) => task.status === "DONE").length;
  return { open: tasks.length - done, done, total: tasks.length };
}
