export type FilterStatus = "all" | "active" | "done";

export interface Task {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
}
