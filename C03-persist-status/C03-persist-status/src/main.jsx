import { createRoot } from "react-dom/client";
import "./mockServer";
import TaskBoard from "./TaskBoard";
import { tasks } from "./tasks";

createRoot(document.getElementById("root")).render(<TaskBoard initialTasks={tasks} />);
