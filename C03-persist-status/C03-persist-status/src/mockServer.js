// Demo only: fakes PATCH /api/tasks/{id}. Remove when a real server exists.
import { tasks } from "./tasks";

const db = structuredClone(tasks);
const realFetch = window.fetch.bind(window);

window.fetch = async (url, options = {}) => {
  if (!String(url).startsWith("/api/tasks/") || options.method !== "PATCH") {
    return realFetch(url, options);
  }
  await new Promise((r) => setTimeout(r, 1000));
  const task = db.find((t) => t.id === String(url).split("/").pop());
  // T3 (Deploy) always fails, to show the error case
  if (!task || task.id === "T3") return new Response(null, { status: 500 });
  task.status = JSON.parse(options.body).status;
  return Response.json(task);
};
