import { Task } from "../types/task.types";
import {
  getAllTasks as getAllTasksFromData,
  addTask,
  updateTask,
  deleteTask,
} from "../data/tasks.data";
import { BadRequestError } from "../types/errors.types";
import { isValidPriority } from "../validations/task.validations";

export const getAllTasks = (): Task[] => {
  return getAllTasksFromData();
};

export const createNewTask = (task: Omit<Task, "id" | "createdAt"> & { id?: number }): Task => {
  if (!task.title || !task.description || !isValidPriority(task.priority)) {
    throw new BadRequestError("Task details are invalid");
  }
  const allTasks = getAllTasksFromData();
  const nextId =
    allTasks.length === 0
      ? 1
      : Math.max(...allTasks.map((t) => t.id)) + 1;
  const newTask: Task = {
    id: nextId,
    title: task.title,
    description: task.description,
    priority: task.priority,
    completed: false,
    createdAt: new Date(),
  };
  return addTask(newTask);
};

export const updateExistingTask = (
  id: number,
  updates: Partial<Task>,
): Task => {
  if (updates.title && !updates.title.trim()) {
    throw new BadRequestError("Title cannot be empty");
  }
  if (updates.description && !updates.description.trim()) {
    throw new BadRequestError("Description cannot be empty");
  }
  if (updates.priority && !isValidPriority(updates.priority)) {
    throw new BadRequestError("Invalid priority");
  }
  return updateTask(id, updates);
};

export const deleteExistingTask = (id: number): void => {
  deleteTask(id);
};

export const updateTaskStatus = (id: number, status: boolean): Task => {
  const updates = {
    completed: status,
  };
  return updateTask(id, updates);
};
