import { useState } from "react";
import type { Section } from "../types";

interface AddTaskFormProps {
  sections: Section[];
  addTask: (text: string, sectionId: string, dueDate?: string) => void;
}

export function AddTaskForm({ sections, addTask }: AddTaskFormProps) {
  const [value, setValue] = useState("");
  const [sectionId, setSectionId] = useState(sections[0]?.id ?? "");
  const [dueDate, setDueDate] = useState("");

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || !sectionId) return;
    addTask(trimmed, sectionId, dueDate || undefined);
    setValue("");
    setDueDate("");
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-1 flex-wrap">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSectionId(s.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                sectionId === s.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <label className="text-xs text-gray-400">Échéance</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Nouvelle tâche..."
          className="flex-1 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
        />
        <button
          type="button"
          onClick={submit}
          className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
        >
          Ajouter
        </button>
      </div>
    </div>
  );
}
