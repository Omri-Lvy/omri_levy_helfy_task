import { TASK_PRIORITIES, TaskPriority } from "../types/task.types";

export const isValidPriority = (value: unknown): value is TaskPriority =>
  typeof value === "string" &&
  (TASK_PRIORITIES as readonly string[]).includes(value);
