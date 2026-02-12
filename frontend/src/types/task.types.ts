export const TASK_PRIORITIES = ["low", "medium", "high"] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export const priorityToCamelCase = (priority: TaskPriority): string =>
  priority.charAt(0).toUpperCase() + priority.slice(1);

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  priority: TaskPriority;
}

export type CreateTaskInput = Pick<Task, "title" | "description" | "priority">;
