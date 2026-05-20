import type { FilterStatus } from "../types";

interface FilterBarProps {
  filter: FilterStatus;
  setFilter: (f: FilterStatus) => void;
}

const FILTERS: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "active", label: "Actives" },
  { value: "done", label: "Terminées" },
];

export function FilterBar({ filter, setFilter }: FilterBarProps) {
  return (
    <div className="flex gap-1 mb-3 px-1">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => setFilter(value)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            filter === value
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-gray-400 hover:text-gray-700 hover:bg-white"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
