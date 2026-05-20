import { useState } from "react";
import type { Task, Section } from "../types";
import { COLOR_STYLES } from "../types";

interface CalendarProps {
  tasks: Task[];
  sections: Section[];
}

const MONTHS_FR = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];
const DAYS_FR = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];

function toLocalISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatFullDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function TaskLine({ task, sectionMap }: { task: Task; sectionMap: Record<string, Section> }) {
  const section = sectionMap[task.category];
  const dotClass = section ? COLOR_STYLES[section.color].dot : "bg-gray-300";
  return (
    <li className="flex items-center gap-2">
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotClass}`} />
      <span className={`text-xs truncate flex-1 ${task.done ? "line-through text-gray-400" : "text-gray-700"}`}>
        {task.text}
      </span>
      <span className="text-xs text-gray-400 flex-shrink-0">
        {section?.name ?? "—"}
      </span>
    </li>
  );
}

export function Calendar({ tasks, sections }: CalendarProps) {
  const sectionMap = Object.fromEntries(sections.map((s) => [s.id, s]));
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const todayStr = toLocalISO(new Date());

  const dueDates = new Set(tasks.map((t) => t.dueDate).filter(Boolean) as string[]);
  const addedDates = new Set(tasks.map((t) => toLocalISO(new Date(t.createdAt))));

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7;

  const days: { date: Date; current: boolean }[] = [];
  for (let i = startOffset - 1; i >= 0; i--)
    days.push({ date: new Date(year, month, -i), current: false });
  for (let d = 1; d <= lastDay.getDate(); d++)
    days.push({ date: new Date(year, month, d), current: true });
  const tail = (7 - (days.length % 7)) % 7;
  for (let i = 1; i <= tail; i++)
    days.push({ date: new Date(year, month + 1, i), current: false });

  const toggleSelect = (str: string) =>
    setSelectedDate((prev) => (prev === str ? null : str));

  const addedOnDay = selectedDate
    ? tasks.filter((t) => toLocalISO(new Date(t.createdAt)) === selectedDate)
    : [];
  const dueOnDay = selectedDate
    ? tasks.filter((t) => t.dueDate === selectedDate)
    : [];
  const hasDayTasks = addedOnDay.length > 0 || dueOnDay.length > 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden sticky top-6">
      <div className="bg-gray-800 px-4 py-4 flex items-center justify-between">
        <span className="text-white font-semibold text-base">
          {MONTHS_FR[month]} {year}
        </span>
        <div className="flex gap-1">
          <button type="button" onClick={() => setViewDate(new Date(year, month - 1, 1))}
            className="text-gray-400 hover:text-white w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-700 transition-colors text-lg">
            ‹
          </button>
          <button type="button" onClick={() => setViewDate(new Date(year, month + 1, 1))}
            className="text-gray-400 hover:text-white w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-700 transition-colors text-lg">
            ›
          </button>
        </div>
      </div>

      <div className="p-3">
        <div className="grid grid-cols-7 mb-1">
          {DAYS_FR.map((d) => (
            <div key={d} className="text-center text-xs font-medium text-gray-400 py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days.map(({ date, current }, i) => {
            const str = toLocalISO(date);
            const isToday = str === todayStr;
            const isSelected = str === selectedDate;
            const hasDue = dueDates.has(str);
            const hasAdded = addedDates.has(str);
            const isPastDue = str < todayStr && hasDue;
            return (
              <div key={i} className="flex flex-col items-center py-0.5">
                <button
                  type="button"
                  onClick={() => toggleSelect(str)}
                  className={`w-7 h-7 flex items-center justify-center rounded-full text-xs font-medium transition-colors
                    ${isToday && !isSelected ? "bg-indigo-600 text-white" : ""}
                    ${isToday && isSelected ? "bg-indigo-800 text-white" : ""}
                    ${isSelected && !isToday ? "bg-gray-200 text-gray-900" : ""}
                    ${!isSelected && !isToday && current ? "text-gray-700 hover:bg-gray-100" : ""}
                    ${!current ? "text-gray-300" : ""}
                  `}
                >
                  {date.getDate()}
                </button>
                <div className="flex gap-0.5 mt-0.5 h-1.5">
                  {hasDue && <span className={`w-1.5 h-1.5 rounded-full ${isPastDue ? "bg-red-400" : "bg-indigo-400"}`} />}
                  {hasAdded && !hasDue && <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-xs font-semibold text-gray-700 capitalize mb-3">
            {formatFullDate(selectedDate)}
          </p>
          {!hasDayTasks && (
            <p className="text-xs text-gray-400 text-center py-2">Aucune tâche ce jour.</p>
          )}
          {dueOnDay.length > 0 && (
            <div className="mb-3">
              <p className="text-xs font-medium text-gray-400 mb-1.5">Échéances</p>
              <ul className="flex flex-col gap-1.5">
                {dueOnDay.map((t) => <TaskLine key={t.id} task={t} sectionMap={sectionMap} />)}
              </ul>
            </div>
          )}
          {addedOnDay.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-400 mb-1.5">Ajoutées ce jour</p>
              <ul className="flex flex-col gap-1.5">
                {addedOnDay.map((t) => <TaskLine key={t.id} task={t} sectionMap={sectionMap} />)}
              </ul>
            </div>
          )}
        </div>
      )}

      {!selectedDate && (
        <div className="border-t border-gray-100 px-4 py-3">
          <p className="text-xs text-gray-400 text-center">
            Cliquez sur un jour pour voir les tâches.
          </p>
        </div>
      )}
    </div>
  );
}
