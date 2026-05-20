import { useState } from "react";
import type { Task, Section, SectionColor } from "../types";
import { SECTION_COLORS, COLOR_STYLES } from "../types";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  section: Section;
  tasks: Task[];
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  onAddTask: (text: string, dueDate?: string) => void;
  onUpdateSection: (updates: Partial<Section>) => void;
  onDeleteSection: () => void;
  canDelete: boolean;
}

export function TaskList({
  section,
  tasks,
  toggleTask,
  deleteTask,
  updateTask,
  onAddTask,
  onUpdateSection,
  onDeleteSection,
  canDelete,
}: TaskListProps) {
  const [editingSection, setEditingSection] = useState(false);
  const [editName, setEditName] = useState(section.name);
  const [editColor, setEditColor] = useState<SectionColor>(section.color);

  const [addingTask, setAddingTask] = useState(false);
  const [newText, setNewText] = useState("");
  const [newDueDate, setNewDueDate] = useState("");

  const v = COLOR_STYLES[section.color];

  const confirmSection = () => {
    const trimmed = editName.trim();
    if (trimmed) onUpdateSection({ name: trimmed, color: editColor });
    else setEditName(section.name);
    setEditingSection(false);
  };

  const cancelSection = () => {
    setEditName(section.name);
    setEditColor(section.color);
    setEditingSection(false);
  };

  const handleAddTask = () => {
    const trimmed = newText.trim();
    if (!trimmed) return;
    onAddTask(trimmed, newDueDate || undefined);
    setNewText("");
    setNewDueDate("");
    setAddingTask(false);
  };

  const cancelAddTask = () => {
    setNewText("");
    setNewDueDate("");
    setAddingTask(false);
  };

  return (
    <div className="rounded-2xl shadow-sm overflow-hidden">
      {editingSection ? (
        <div className={`${COLOR_STYLES[editColor].header} px-5 py-3 flex flex-col gap-3`}>
          <div className="flex items-center gap-2">
            <input
              autoFocus
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") confirmSection();
                if (e.key === "Escape") cancelSection();
              }}
              placeholder="Nom de la section..."
              className="flex-1 bg-white/20 text-white placeholder-white/60 border border-white/30 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button type="button" onClick={confirmSection} className="text-white hover:text-white/70 transition-colors" aria-label="Confirmer">✓</button>
            <button type="button" onClick={cancelSection} className="text-white/60 hover:text-white transition-colors" aria-label="Annuler">✕</button>
          </div>
          <div className="flex gap-2 flex-wrap">
            {SECTION_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setEditColor(c)}
                className={`w-5 h-5 rounded-full ${COLOR_STYLES[c].swatch} transition-transform hover:scale-110 ${
                  editColor === c ? `scale-125 ring-2 ring-offset-1 ring-offset-transparent ${COLOR_STYLES[c].ring}` : ""
                }`}
                aria-label={c}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className={`${v.header} px-5 py-4 flex items-center justify-between group/header`}>
          <h2 className="text-white font-semibold text-lg tracking-tight">{section.name}</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => { setEditName(section.name); setEditColor(section.color); setEditingSection(true); }}
              className="text-white/40 hover:text-white transition-colors opacity-0 group-hover/header:opacity-100 text-sm"
              aria-label="Renommer la section"
            >
              ✎
            </button>
            {canDelete && (
              <button
                type="button"
                onClick={onDeleteSection}
                className="text-white/30 hover:text-white/80 transition-colors opacity-0 group-hover/header:opacity-100 text-base leading-none"
                aria-label="Supprimer la section"
              >
                ×
              </button>
            )}
            <span className={`${v.badge} text-xs font-medium px-2.5 py-1 rounded-full`}>
              {tasks.length} tâche{tasks.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      )}

      <div className="bg-white">
        {tasks.length > 0 && (
          <ul className="divide-y divide-gray-100">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
                updateTask={updateTask}
              />
            ))}
          </ul>
        )}

        {addingTask ? (
          <div className="px-5 py-3 border-t border-gray-100 flex flex-col gap-2">
            <div className="flex gap-2 items-center">
              <input
                autoFocus
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddTask();
                  if (e.key === "Escape") cancelAddTask();
                }}
                placeholder="Nouvelle tâche..."
                className="flex-1 text-sm px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
              />
              <input
                type="date"
                value={newDueDate}
                onChange={(e) => setNewDueDate(e.target.value)}
                className="text-xs text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              />
              <button type="button" onClick={handleAddTask} className="text-indigo-500 hover:text-indigo-700 transition-colors text-base" aria-label="Confirmer">✓</button>
              <button type="button" onClick={cancelAddTask} className="text-gray-400 hover:text-gray-600 transition-colors text-base" aria-label="Annuler">✕</button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setAddingTask(true)}
            className="w-full px-5 py-3 text-left text-sm text-gray-400 hover:text-gray-600 border-t border-gray-100 hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <span className="text-base font-medium leading-none">+</span>
            Ajouter une tâche
          </button>
        )}
      </div>
    </div>
  );
}
