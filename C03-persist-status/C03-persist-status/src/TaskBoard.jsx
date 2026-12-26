import { useRef, useState } from "react";
import { taskSummary } from "./taskSummary";
import { saveStatus } from "./api";

export default function TaskBoard({ initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [openOnly, setOpenOnly] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false); // blocks a second click before re-render

  const { open, done, total } = taskSummary(tasks);
  const visible = openOnly ? tasks.filter((t) => t.status === "OPEN") : tasks;

  async function toggle(task) {
    if (inFlight.current) return;
    inFlight.current = true;
    setSaving(true);
    setError("");

    try {
      const status = task.status === "OPEN" ? "DONE" : "OPEN";
      const saved = await saveStatus(task.id, status);
      setTasks((prev) => prev.map((t) => (t.id === saved.id ? saved : t)));
    } catch (err) {
      setError(`Could not save "${task.title}". ${err.message}`);
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }

  return (
    <main>
      <h1>Task board</h1>
      <p>Open: {open} | Done: {done} | Total: {total}</p>

      {saving && <p role="status">Saving...</p>}
      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}

      <label>
        <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
        Show open only
      </label>

      {visible.length === 0 ? (
        <p>No tasks</p>
      ) : (
        <ul>
          {visible.map((t) => (
            <li key={t.id}>
              <label>
                <input type="checkbox" checked={t.status === "DONE"} disabled={saving} onChange={() => toggle(t)} />
                {t.title}
              </label>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
