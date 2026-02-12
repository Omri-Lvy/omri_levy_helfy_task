import React, { useState } from "react";
import type { CreateTaskInput, TaskPriority } from "../types/task.types";
import { TASK_PRIORITIES, priorityToCamelCase } from "../types/task.types";
import "../style/task-form.css";

interface TaskFormProps {
  onSubmit: (input: CreateTaskInput) => Promise<void>;
  onCancel?: () => void;
  initial?: Partial<CreateTaskInput>;
  submitLabel?: string;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  onSubmit,
  onCancel,
  initial = {},
  submitLabel = "Add Task",
}) => {
  const [title, setTitle] = useState(initial.title ?? "");
  const [description, setDescription] = useState(initial.description ?? "");
  const [priority, setPriority] = useState<TaskPriority>(
    initial.priority ?? "medium",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setIsSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        priority,
      });
      setTitle("");
      setDescription("");
      setPriority("medium");
      if (!initial.title && onCancel) onCancel();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-form-input"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        className="task-form-input task-form-textarea"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <select
        className="task-form-input task-form-select"
        value={priority}
        onChange={(e) => setPriority(e.target.value as TaskPriority)}
      >
        {TASK_PRIORITIES.map((priority) => (
          <option key={priority} value={priority}>
            {priorityToCamelCase(priority)}
          </option>
        ))}
      </select>
      <div className="task-form-actions">
        <button
          type="submit"
          className="task-form-submit"
          disabled={isSubmitting}
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="task-form-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
