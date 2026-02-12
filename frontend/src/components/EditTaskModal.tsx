import React from "react";
import type { Task } from "../types/task.types";
import { TaskForm } from "./TaskForm";
import "../style/modal.css";

interface EditTaskModalProps {
  task: Task;
  onSave: (input: { title: string; description: string; priority: Task["priority"] }) => Promise<void>;
  onClose: () => void;
}

export const EditTaskModal: React.FC<EditTaskModalProps> = ({
  task,
  onSave,
  onClose,
}) => {
  const handleSubmit = async (input: {
    title: string;
    description: string;
    priority: Task["priority"];
  }) => {
    await onSave(input);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">Edit Task</h3>
        <TaskForm
          initial={{
            title: task.title,
            description: task.description,
            priority: task.priority,
          }}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitLabel="Save"
        />
      </div>
    </div>
  );
};
