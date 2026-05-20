import { useState, useEffect } from "react";
import type { FilterStatus, Task, Section, SectionColor } from "./types";
import { SECTION_COLORS, COLOR_STYLES } from "./types";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { FilterBar } from "./components/FilterBar";
import { TaskList } from "./components/TaskList";
import { Calendar } from "./components/Calendar";

const DEFAULT_SECTIONS: Section[] = [
  { id: "personal", name: "Personal Task", color: "indigo" },
  { id: "company", name: "Company Task", color: "violet" },
];

function generateId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("todo-dashboard-tasks", []);
  const [sections, setSections] = useLocalStorage<Section[]>("todo-dashboard-sections", DEFAULT_SECTIONS);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [addingSection, setAddingSection] = useState(false);
  const [newSectionName, setNewSectionName] = useState("");
  const [newSectionColor, setNewSectionColor] = useState<SectionColor>("emerald");

  useEffect(() => {
    const needsMigration = tasks.some(
      (t) => !t.category || (t.category as string) === "kelkoo"
    );
    if (needsMigration) {
      setTasks((prev) =>
        prev.map((t) => ({
          ...t,
          category:
            !t.category ? "personal"
            : t.category === "kelkoo" ? "company"
            : t.category,
        }))
      );
    }
  }, []);

  const applyFilter = (list: Task[]) =>
    list
      .filter((t) =>
        filter === "all" ? true : filter === "active" ? !t.done : t.done
      )
      .sort((a, b) => {
        if (a.dueDate && b.dueDate) return a.dueDate < b.dueDate ? -1 : 1;
        if (a.dueDate) return -1;
        if (b.dueDate) return 1;
        return b.createdAt - a.createdAt;
      });

  const addTask = (text: string, sectionId: string, dueDate?: string) => {
    setTasks((prev) => [
      { id: generateId(), text, done: false, createdAt: Date.now(), category: sectionId, dueDate },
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

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const addSection = () => {
    const name = newSectionName.trim();
    if (!name) return;
    const newSection: Section = { id: generateId(), name, color: newSectionColor };
    setSections((prev) => [...prev, newSection]);
    setNewSectionName("");
    setNewSectionColor("emerald");
    setAddingSection(false);
  };

  const updateSection = (id: string, updates: Partial<Section>) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  };

  const deleteSection = (id: string) => {
    const fallback = sections.find((s) => s.id !== id)?.id;
    if (fallback) {
      setTasks((prev) =>
        prev.map((t) => (t.category === id ? { ...t, category: fallback } : t))
      );
    }
    setSections((prev) => prev.filter((s) => s.id !== id));
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-14 px-6 pb-14">
      <div className="w-full max-w-5xl">

        <div className="mb-7">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Jolyanne Tasks</h1>
          <p className="text-sm text-gray-400 mt-1">
            {tasks.length === 0
              ? "Aucune tâche pour le moment."
              : `${doneCount} / ${tasks.length} terminée${doneCount > 1 ? "s" : ""}`}
          </p>
        </div>

        <FilterBar filter={filter} setFilter={setFilter} />

        <div className="flex gap-5 items-start">
          <div className="flex-1 min-w-0 flex flex-col gap-5">
            {sections.map((section) => (
              <TaskList
                key={section.id}
                section={section}
                tasks={applyFilter(tasks.filter((t) => t.category === section.id))}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
                updateTask={updateTask}
                onAddTask={(text, dueDate) => addTask(text, section.id, dueDate)}
                onUpdateSection={(updates) => updateSection(section.id, updates)}
                onDeleteSection={() => deleteSection(section.id)}
                canDelete={sections.length > 1}
              />
            ))}

            {addingSection ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <p className="text-sm font-medium text-gray-700 mb-3">Nouvelle section</p>
                <input
                  autoFocus
                  value={newSectionName}
                  onChange={(e) => setNewSectionName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addSection();
                    if (e.key === "Escape") setAddingSection(false);
                  }}
                  placeholder="Nom de la section (emoji bienvenus 🎯)"
                  className="w-full px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
                />
                <div className="flex gap-2 mb-4">
                  {SECTION_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewSectionColor(c)}
                      className={`w-6 h-6 rounded-full ${COLOR_STYLES[c].swatch} transition-transform hover:scale-110 ${
                        newSectionColor === c
                          ? `scale-125 ring-2 ring-offset-2 ${COLOR_STYLES[c].ring}`
                          : ""
                      }`}
                      aria-label={c}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={addSection}
                    className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Créer
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAddingSection(false); setNewSectionName(""); }}
                    className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAddingSection(true)}
                className="w-full py-3 rounded-2xl border-2 border-dashed border-gray-300 text-gray-400 text-sm hover:border-indigo-400 hover:text-indigo-500 transition-colors"
              >
                + Nouvelle section
              </button>
            )}
          </div>

          <div className="w-72 flex-shrink-0">
            <Calendar tasks={tasks} sections={sections} />
          </div>
        </div>

      </div>
    </div>
  );
}
