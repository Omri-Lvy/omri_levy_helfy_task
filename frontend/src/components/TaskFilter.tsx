import React from "react";
import "../style/task-filter.css";

export type TaskFilterValue = "all" | "completed" | "pending";

interface TaskFilterProps {
  value: TaskFilterValue;
  onChange: (value: TaskFilterValue) => void;
}

const FILTER_OPTIONS: { value: TaskFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "completed", label: "Completed" },
  { value: "pending", label: "Pending" },
];

export const TaskFilter: React.FC<TaskFilterProps> = ({ value, onChange }) => {
  return (
    <div className="task-filter">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`task-filter-btn ${value === option.value ? "task-filter-btn-active" : ""}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
