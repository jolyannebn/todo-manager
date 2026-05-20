import { useState } from "react";
import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
}

function formatTimestamp(ts: number): string {
  return new Date(ts).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
}

function formatDueDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
}

function dueDateClass(dateStr: string, done: boolean): string {
  if (done) return "text-gray-400 bg-gray-100";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [y, m, d] = dateStr.split("-").map(Number);
  const due = new Date(y, m - 1, d);
  const diff = Math.floor((due.getTime() - today.getTime()) / 86400000);
  if (diff < 0) return "text-red-600 bg-red-50";
  if (diff === 0) return "text-orange-500 bg-orange-50";
  if (diff <= 3) return "text-amber-600 bg-amber-50";
  return "text-gray-500 bg-gray-100";
}

export function TaskItem({ task, toggleTask, deleteTask, updateTask }: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.text);
  const [editDueDate, setEditDueDate] = useState(task.dueDate ?? "");

  const confirm = () => {
    const trimmed = editValue.trim();
    if (trimmed) {
      updateTask(task.id, {
        text: trimmed,
        dueDate: editDueDate || undefined,
      });
    } else {
      setEditValue(task.text);
    }
    setEditing(false);
  };

  const cancel = () => {
    setEditValue(task.text);
    setEditDueDate(task.dueDate ?? "");
    setEditing(false);
  };

  return (
    <li
      className={`flex items-start gap-3 px-5 py-3.5 group transition-colors hover:bg-gray-50 ${
        task.done ? "opacity-55" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => toggleTask(task.id)}
        className="w-4 h-4 accent-indigo-600 cursor-pointer flex-shrink-0 mt-0.5"
      />

      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="flex flex-col gap-2">
            <input
              autoFocus
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") confirm();
                if (e.key === "Escape") cancel();
              }}
              className="text-sm bg-white border border-indigo-300 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
            />
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-400">Échéance</label>
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              {editDueDate && (
                <button
                  type="button"
                  onClick={() => setEditDueDate("")}
                  className="text-xs text-gray-400 hover:text-red-400 transition-colors"
                >
                  Retirer
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <span
              className={`text-sm leading-snug transition-colors block ${
                task.done ? "line-through text-gray-400" : "text-gray-800"
              }`}
            >
              {task.text}
            </span>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="text-xs text-gray-400">
                Ajouté le {formatTimestamp(task.createdAt)}
              </span>
              {task.dueDate && (
                <span
                  className={`text-xs font-medium px-1.5 py-0.5 rounded ${dueDateClass(
                    task.dueDate,
                    task.done
                  )}`}
                >
                  Échéance : {formatDueDate(task.dueDate)}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
        {editing ? (
          <>
            <button
              type="button"
              onClick={confirm}
              className="text-indigo-500 hover:text-indigo-700 transition-colors"
              aria-label="Confirmer"
            >
              ✓
            </button>
            <button
              type="button"
              onClick={cancel}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Annuler"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setEditValue(task.text);
                setEditDueDate(task.dueDate ?? "");
                setEditing(true);
              }}
              aria-label="Modifier"
              className="text-gray-300 hover:text-indigo-400 transition-colors opacity-0 group-hover:opacity-100 text-base leading-none"
            >
              ✎
            </button>
            <button
              type="button"
              onClick={() => deleteTask(task.id)}
              aria-label="Supprimer"
              className="text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 text-xl leading-none"
            >
              ×
            </button>
          </>
        )}
      </div>
    </li>
  );
}
