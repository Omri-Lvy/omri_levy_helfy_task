import { useEffect, useState } from "react";
import {
  getTasks,
  createTask as createTaskService,
  updateTask as updateTaskService,
  deleteTask as deleteTaskService,
  updateTaskStatus as updateTaskStatusService,
} from "../api/tasks.service";
import type { Task, CreateTaskInput } from "../types/task.types";

export interface TasksActions {
  createTask: (input: CreateTaskInput) => Promise<void>;
  updateTask: (task: Task) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  updateTaskStatus: (id: number, status: boolean) => Promise<void>;
}

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    try {
      const tasks = await getTasks();
      setTasks(tasks);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (input: CreateTaskInput) => {
    try {
      const newTask = await createTaskService(input);
      setTasks([...tasks, newTask]);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  const updateTask = async (task: Task) => {
    try {
      const updatedTask = await updateTaskService(task);
      setTasks(tasks.map((t) => (t.id === task.id ? updatedTask : t)));
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await deleteTaskService(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  const updateTaskStatus = async (id: number, status: boolean) => {
    try {
      const updatedTask = await updateTaskStatusService(id, status);
      setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  return {
    tasks,
    isLoading,
    error,
    tasksActions: {
      createTask,
      updateTask,
      deleteTask,
      updateTaskStatus,
    },
  };
};
