import { Request, Response, NextFunction } from "express";
import { BadRequestError } from "../types/errors.types";
import { isValidPriority } from "../validations/task.validations";

const parseTaskId = (id: string): number => {
  const taskId = Number(id);
  if (isNaN(taskId) || !Number.isInteger(taskId) || taskId <= 0) {
    throw new BadRequestError("Invalid task ID");
  }
  return taskId;
};

export const validateCreateTaskRequest = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const { title, description, priority } = req.body;
  if (!title || !description || !priority) {
    throw new BadRequestError("Missing required fields");
  }
  if (typeof title !== "string" || !title.trim()) {
    throw new BadRequestError(
      "Title is required and must be a non-empty string",
    );
  }
  if (typeof description !== "string" || !description.trim()) {
    throw new BadRequestError(
      "Description is required and must be a non-empty string",
    );
  }
  if (!isValidPriority(priority)) {
    throw new BadRequestError("Valid priority is required (low, medium, high)");
  }
  next();
};

export const validateUpdateTaskRequest = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  if (!req.params.id) {
    throw new BadRequestError("Task ID is required");
  }
  const taskId = parseTaskId(req.params.id as string);
  const { title, description, priority } = req.body;
  if ((title && typeof title !== "string") || !title.trim()) {
    throw new BadRequestError("Title must be a non-empty string");
  }
  if ((description && typeof description !== "string") || !description.trim()) {
    throw new BadRequestError("Description must be a non-empty string");
  }
  if (priority && !isValidPriority(priority)) {
    throw new BadRequestError("Valid priority is required (low, medium, high)");
  }
  (req as Request & { taskId: number }).taskId = taskId;
  next();
};

export const validateChangeTaskStatusRequest = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  if (!req.params.id) {
    throw new BadRequestError("Task ID is required");
  }
  const taskId = parseTaskId(req.params.id as string);
  (req as Request & { taskId: number }).taskId = taskId;
  if (
    !req.query.status ||
    (req.query.status !== "true" && req.query.status !== "false")
  ) {
    throw new BadRequestError("Invalid status");
  }
  const status = req.query.status === "true" ? true : false;
  (req as Request & { taskId: number; status: boolean }).taskId = taskId;
  (req as Request & { taskId: number; status: boolean }).status = status;
  next();
};

export const validateDeleteTaskRequest = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  if (!req.params.id) {
    throw new BadRequestError("Task ID is required");
  }
  const taskId = parseTaskId(req.params.id as string);
  (req as Request & { taskId: number }).taskId = taskId;
  next();
};
