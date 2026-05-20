import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}

export function TaskItem({ task, toggleTask, deleteTask }: TaskItemProps) {
  return (
    <li
      className={`flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100 group transition-all hover:shadow-md ${
        task.done ? "opacity-60" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => toggleTask(task.id)}
        className="w-4 h-4 accent-indigo-600 cursor-pointer flex-shrink-0"
      />
      <span
        className={`flex-1 text-sm leading-snug transition-colors ${
          task.done ? "line-through text-gray-400" : "text-gray-800"
        }`}
      >
        {task.text}
      </span>
      <button
        onClick={() => deleteTask(task.id)}
        aria-label="Supprimer la tâche"
        className="text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 text-xl leading-none"
      >
        ×
      </button>
    </li>
  );
}
