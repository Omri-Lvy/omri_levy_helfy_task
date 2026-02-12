import type { Task, CreateTaskInput } from "../types/task.types";
import api from "./api";

const baseUrl = "/tasks";

export const getTasks = async () => {
  const response = await api.get<Task[]>(baseUrl);
  return response.data;
};

export const createTask = async (input: CreateTaskInput) => {
  const response = await api.post<Task>(baseUrl, input);
  return response.data;
};

export const updateTask = async (task: Task) => {
  const response = await api.put<Task>(`${baseUrl}/${task.id}`, task);
  return response.data;
};

export const deleteTask = async (id: number) => {
  const response = await api.delete<void>(`${baseUrl}/${id}`);
  return response.data;
};

export const updateTaskStatus = async (id: number, status: boolean) => {
  const response = await api.request<Task>({
    method: "patch",
    url: `${baseUrl}/${id}/status`,
    params: { status: String(status) },
  });
  return response.data;
};
