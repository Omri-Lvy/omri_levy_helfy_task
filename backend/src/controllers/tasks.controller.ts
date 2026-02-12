import { Request, Response } from "express";
import {
  getAllTasks,
  createNewTask,
  updateExistingTask,
  deleteExistingTask,
  updateTaskStatus,
} from "../services/tasks.service";
import {
  RequestWithTaskId,
  RequestWithTaskIdAndStatus,
} from "../types/express.types";

export const getAllTasksController = (req: Request, res: Response): void => {
  const tasks = getAllTasks();
  res.status(200).json(tasks);
};

export const createNewTaskController = (req: Request, res: Response): void => {
  const task = createNewTask(req.body);
  res.status(201).json(task);
};

export const updateTaskController = (req: Request, res: Response): void => {
  const taskId = (req as RequestWithTaskId).taskId;
  const task = updateExistingTask(taskId, req.body);
  res.status(200).json(task);
};

export const deleteTaskController = (req: Request, res: Response): void => {
  const taskId = (req as RequestWithTaskId).taskId;
  deleteExistingTask(taskId);
  res.status(204).send();
};

export const changeTaskStatusController = (
  req: Request,
  res: Response,
): void => {
  const { taskId, status } = req as RequestWithTaskIdAndStatus;
  const task = updateTaskStatus(taskId, status);
  res.status(200).json(task);
};
