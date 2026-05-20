export type FilterStatus = "all" | "active" | "done";

export const SECTION_COLORS = [
  "indigo", "violet", "emerald", "rose", "amber", "sky", "teal", "orange",
] as const;
export type SectionColor = typeof SECTION_COLORS[number];

export const COLOR_STYLES: Record<
  SectionColor,
  { header: string; badge: string; dot: string; swatch: string; ring: string }
> = {
  indigo:  { header: "bg-indigo-600",  badge: "bg-indigo-500/50 text-indigo-100",   dot: "bg-indigo-400",  swatch: "bg-indigo-500",  ring: "ring-indigo-400" },
  violet:  { header: "bg-violet-600",  badge: "bg-violet-500/50 text-violet-100",   dot: "bg-violet-400",  swatch: "bg-violet-500",  ring: "ring-violet-400" },
  emerald: { header: "bg-emerald-600", badge: "bg-emerald-500/50 text-emerald-100", dot: "bg-emerald-400", swatch: "bg-emerald-500", ring: "ring-emerald-400" },
  rose:    { header: "bg-rose-600",    badge: "bg-rose-500/50 text-rose-100",       dot: "bg-rose-400",    swatch: "bg-rose-500",    ring: "ring-rose-400" },
  amber:   { header: "bg-amber-500",   badge: "bg-amber-400/50 text-amber-100",     dot: "bg-amber-400",   swatch: "bg-amber-500",   ring: "ring-amber-400" },
  sky:     { header: "bg-sky-600",     badge: "bg-sky-500/50 text-sky-100",         dot: "bg-sky-400",     swatch: "bg-sky-500",     ring: "ring-sky-400" },
  teal:    { header: "bg-teal-600",    badge: "bg-teal-500/50 text-teal-100",       dot: "bg-teal-400",    swatch: "bg-teal-500",    ring: "ring-teal-400" },
  orange:  { header: "bg-orange-500",  badge: "bg-orange-400/50 text-orange-100",   dot: "bg-orange-400",  swatch: "bg-orange-500",  ring: "ring-orange-400" },
};

export interface Section {
  id: string;
  name: string;
  color: SectionColor;
}

export interface Task {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
  category: string; // section id
  dueDate?: string;
}
