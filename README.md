# Jolyanne Tasks

A personal task management dashboard built with React 19, TypeScript, Vite and Tailwind CSS. No backend, no external UI library — all data lives in the browser's `localStorage`.

> **About this project** — This app was built as an experiment in **vibe coding** with [Claude Code](https://claude.ai/code). The entire codebase was generated through natural language conversation with the AI, without writing a single line of code manually. The goal was to explore how far an AI coding assistant can take a project from scratch: scaffolding, feature development, design iterations, bug fixes, git setup, and documentation.

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 19 + TypeScript |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 3 |
| State | `useState` + custom `useLocalStorage` hook |
| Persistence | Browser `localStorage` |

---

## UI Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  Jolyanne Tasks                                                 │
│  3 / 12 completed                                               │
├──────────────────────────────────────┬──────────────────────────┤
│  [ All ]  [ Active ]  [ Done ]       │                          │
│                                      │                          │
│  ┌────────────────────────────────┐  │  ┌──────────────────┐   │
│  │  🟣  Personal Task      4 ✎ × │  │  │  May 2026    ‹ › │   │
│  ├────────────────────────────────┤  │  ├──────────────────┤   │
│  │ □  Fix dashboard bug           │  │  │Lu Ma Me Je Ve Sa │   │
│  │    Added May 18 · Due May 22 🔴│  │  │          1  2  3 │   │
│  ├────────────────────────────────┤  │  │ 4  5  6  7  8  9 │   │
│  │ □  Write weekly report         │  │  │11 12 13 14 15 16 │   │
│  │    Added May 20 · Due May 30   │  │  │18 19 [20]21•22 23│   │
│  ├────────────────────────────────┤  │  │25 26 27 28 29 30 │   │
│  │ ☑  Update dependencies ──────  │  │  └──────────────────┘   │
│  │    Added May 15                │  │                          │
│  ├────────────────────────────────┤  │  ┌──────────────────┐   │
│  │  + Add a task                  │  │  │ Wednesday 21 May │   │
│  └────────────────────────────────┘  │  │ Due              │   │
│                                      │  │ • Fix dashboard  │   │
│  ┌────────────────────────────────┐  │  │ Added            │   │
│  │  🔵  Company Task       2 ✎ × │  │  │ • Write report   │   │
│  ├────────────────────────────────┤  │  └──────────────────┘   │
│  │ □  Prepare Q3 slides           │  │                          │
│  │    Added May 19 · Due Jun 1    │  │                          │
│  ├────────────────────────────────┤  │                          │
│  │  + Add a task                  │  │                          │
│  └────────────────────────────────┘  │                          │
│                                      │                          │
│  [ + New section ]                   │                          │
└──────────────────────────────────────┴──────────────────────────┘
```

> `[20]` = today (indigo circle) · `•` = day with a due task

---

## Features

### Tasks

- **Add** a task directly in its section — inline form with a text field and an optional due date
- **Complete** a task via checkbox — completed tasks are shown with strikethrough and dimmed opacity
- **Edit** a task name inline — hover to reveal the pencil icon, press Enter or click ✓ to save, Escape to cancel
- **Set or update a due date** — in edit mode, a date picker lets you define or clear the deadline
- **Delete** a task — hover to reveal the × button

Each task card displays:
- Creation date (`Added May 20`)
- Due date badge with urgency coloring:

  | Color | Meaning |
  |---|---|
  | 🔴 Red | Overdue |
  | 🟠 Orange | Due today |
  | 🟡 Amber | Due within 3 days |
  | ⚪ Gray | Future or no due date |

---

### Sections

- **Dynamic sections** — create as many sections as you want
- **Rename** a section by hovering its header and clicking ✎
- **Recolor** a section from a palette of 8 colors (indigo, violet, emerald, rose, amber, sky, teal, orange) — the header updates live while picking
- **Emoji support** in section names (e.g. `🏠 Home`, `💼 Work`, `🎯 Goals`)
- **Delete** a section — tasks are automatically moved to the first remaining section
- Two default sections on first load: **Personal Task** (indigo) and **Company Task** (violet)

---

### Filters

Three global filters apply across all sections simultaneously:

| Filter | Shows |
|---|---|
| All | Every task |
| Active | Uncompleted tasks only |
| Done | Completed tasks only |

Tasks within each section are **sorted by due date** (earliest first), then by creation date descending for tasks without a deadline.

---

### Calendar

- Displays the current month with **month navigation** (‹ ›)
- Today is highlighted with an indigo circle
- Days with due tasks show a colored dot underneath:
  - 🔴 Red dot — at least one task is overdue
  - 🔵 Indigo dot — upcoming due date
  - ⚪ Gray dot — tasks were added on that day (no due date)
- **Click any day** to reveal a detail panel showing:
  - Tasks **due on that day**
  - Tasks **added on that day**
  - Each entry shows the task name and its section

---

### Persistence

All data is saved to `localStorage` with no server needed:

```
localStorage
├── "todo-dashboard-tasks"      →  Task[]
└── "todo-dashboard-sections"   →  Section[]
```

Data survives page reloads, browser restarts, and server restarts. It is scoped to the browser and device.

---

## Data Model

```ts
interface Task {
  id: string          // hex UUID (crypto.getRandomValues)
  text: string        // task label (supports emoji)
  done: boolean
  createdAt: number   // Unix timestamp (ms)
  category: string    // section id
  dueDate?: string    // "YYYY-MM-DD" (optional)
}

interface Section {
  id: string
  name: string        // supports emoji
  color: SectionColor // "indigo" | "violet" | "emerald" | "rose" | "amber" | "sky" | "teal" | "orange"
}
```

---

## Component Architecture

```
App
│
├── FilterBar
│     └── status filter buttons (All / Active / Done)
│
├── TaskList  ×n  (one per section)
│   ├── Section header
│   │   ├── Normal mode:  title · badge · ✎ rename · × delete
│   │   └── Edit mode:    name input · color palette · ✓ · ✕
│   ├── TaskItem  ×n
│   │   ├── Normal mode:  checkbox · text · creation date · due badge · ✎ · ×
│   │   └── Edit mode:    text input · date picker · ✓ · ✕
│   └── Add task row
│       ├── Collapsed:  "+ Add a task" button
│       └── Expanded:   text input · date picker · ✓ · ✕
│
├── Add section panel
│   ├── Collapsed:  dashed "+ New section" button
│   └── Expanded:   name input · color palette · Create · Cancel
│
└── Calendar
    ├── Month header + navigation
    ├── Day grid  (clickable)
    └── Day detail panel  (shown on click)
        ├── Tasks due that day
        └── Tasks added that day
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev          # → http://localhost:5173

# Type-check
npx tsc --noEmit

# Production build
npm run build
```

### Custom hostname (optional)

To access the app at `http://personaltask:5173` instead of `localhost`:

```bash
# 1. Add the alias to /etc/hosts (requires sudo)
echo "127.0.0.1  personaltask" | sudo tee -a /etc/hosts

# 2. The Vite config already includes:
#    server: { host: "0.0.0.0", allowedHosts: ["personaltask"] }
```

### Auto-start as a systemd service

```bash
sudo cp personal-task.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable personal-task.service
sudo systemctl start personal-task.service

# Check status
sudo systemctl status personal-task.service
```

---

## Project Structure

```
src/
├── types.ts                   # Task, Section, SectionColor, COLOR_STYLES
├── hooks/
│   └── useLocalStorage.ts     # Generic localStorage ↔ React state sync
├── components/
│   ├── FilterBar.tsx
│   ├── TaskList.tsx            # Section card + inline add form
│   ├── TaskItem.tsx            # Task row + inline edit
│   └── Calendar.tsx           # Month grid + day detail panel
└── App.tsx                    # Root — all state and business logic
```
