import { NotFoundError } from "../types/errors.types";
import { Task } from "../types/task.types";

const tasksData: Task[] = [];

export const getAllTasks = (): Task[] => {
  return tasksData;
};

export const addTask = (task: Task): Task => {
  tasksData.push(task);
  return task;
};

export const updateTask = (id: number, updates: Partial<Task>): Task => {
  const task = tasksData.find((task) => task.id === id);
  if (!task) {
    throw new NotFoundError(`Task with id ${id} not found`);
  }
  Object.assign(task, updates);
  return task;
};

export const deleteTask = (id: number): void => {
  const task = tasksData.find((task) => task.id === id);
  if (!task) {
    throw new NotFoundError(`Task with id ${id} not found`);
  }
  tasksData.splice(tasksData.indexOf(task), 1);
  return;
};
