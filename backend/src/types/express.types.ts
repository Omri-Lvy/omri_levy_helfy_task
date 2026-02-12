import { Request } from "express";

export interface RequestWithTaskId extends Request {
  taskId: number;
}

export interface RequestWithTaskIdAndStatus extends Request {
  taskId: number;
  status: boolean;
}
