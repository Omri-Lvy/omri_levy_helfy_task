import React from "react";
import type { Task } from "../types/task.types";
import { priorityToCamelCase } from "../types/task.types";
import type { TasksActions } from "../hooks/useTasks";
import "../style/task-item.css";

interface TaskItemProps {
  task: Task;
  tasksActions: TasksActions;
  onEdit: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  tasksActions,
  onEdit,
}) => {
  const handleTaskStatusChange = async (status: boolean) => {
    try {
      await tasksActions.updateTaskStatus(task.id, status);
    } catch (error) {
      console.error(error);
    }
  };

  const handleTaskDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await tasksActions.deleteTask(task.id);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={`task-item task-item-priority-${task.priority}`}>
      <div className="task-item-header">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={(e) => handleTaskStatusChange(e.target.checked)}
          aria-label="Toggle completion"
        />
        <h3 className="task-title">{task.title}</h3>
      </div>
      <p className="task-description">{task.description}</p>
      <div className="task-details">
        <span className={`task-priority-badge task-priority-${task.priority}`}>
          {priorityToCamelCase(task.priority)}
        </span>
        <span className="task-created-at">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
      <div className="task-item-actions">
        <button
          type="button"
          className="task-edit"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button type="button" className="task-delete" onClick={handleTaskDelete}>
          Delete
        </button>
      </div>
    </div>
  );
};
