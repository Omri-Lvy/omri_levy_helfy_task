import { Router } from "express";
import {
  getAllTasksController,
  createNewTaskController,
  updateTaskController,
  deleteTaskController,
  changeTaskStatusController,
} from "../controllers/tasks.controller";
import {
  validateCreateTaskRequest,
  validateUpdateTaskRequest,
  validateChangeTaskStatusRequest,
  validateDeleteTaskRequest,
} from "../middleware/validationMiddleware";

const tasksRouter = Router();

tasksRouter.get("/", getAllTasksController);
tasksRouter.post("/", validateCreateTaskRequest, createNewTaskController);
tasksRouter.put("/:id", validateUpdateTaskRequest, updateTaskController);
tasksRouter.delete("/:id", validateDeleteTaskRequest, deleteTaskController);
tasksRouter.patch(
  "/:id/status",
  validateChangeTaskStatusRequest,
  changeTaskStatusController,
);

export default tasksRouter;
