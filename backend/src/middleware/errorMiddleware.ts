import { Request, Response, NextFunction } from "express";
import { NotFoundError, BadRequestError } from "../types/errors.types";

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof NotFoundError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }
  if (err instanceof BadRequestError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
};
