import { useState } from "react";
import type { FilterStatus, Task } from "./types";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { AddTaskForm } from "./components/AddTaskForm";
import { FilterBar } from "./components/FilterBar";
import { TaskList } from "./components/TaskList";

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("todo-dashboard-tasks", []);
  const [filter, setFilter] = useState<FilterStatus>("all");

  const filteredTasks = tasks.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.done : t.done
  );

  const addTask = (text: string) => {
    setTasks((prev) => [
      { id: crypto.randomUUID(), text, done: false, createdAt: Date.now() },
      ...prev,
    ]);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-14 px-4 pb-14">
      <div className="w-full max-w-md">

        <div className="mb-7">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
            Todo Dashboard
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {tasks.length === 0
              ? "Aucune tâche pour le moment."
              : `${doneCount} / ${tasks.length} tâche${tasks.length > 1 ? "s" : ""} terminée${doneCount > 1 ? "s" : ""}`}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-4">
          <AddTaskForm addTask={addTask} />
        </div>

        <FilterBar filter={filter} setFilter={setFilter} />

        <TaskList
          tasks={filteredTasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />

      </div>
    </div>
  );
}
