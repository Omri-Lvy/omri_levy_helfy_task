import { useRef, useCallback, useState, useMemo } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import type { EmblaOptionsType } from "embla-carousel";
import { TaskItem } from "./TaskItem";
import { TaskForm } from "./TaskForm";
import { TaskFilter, type TaskFilterValue } from "./TaskFilter";
import { EditTaskModal } from "./EditTaskModal";
import { useAutoScroll } from "../hooks/useAutoScroll";
import "../style/task-list.css";
import { useTasks } from "../hooks/useTasks";
import type { Task } from "../types/task.types";

interface TaskListProps {
  options?: EmblaOptionsType;
}

const filterTasks = (tasks: Task[], filter: TaskFilterValue): Task[] => {
  if (filter === "completed") return tasks.filter((t) => t.completed);
  if (filter === "pending") return tasks.filter((t) => !t.completed);
  return tasks;
};

export const TaskList: React.FC<TaskListProps> = ({
  options = {
    loop: true,
    duration: 60,
  },
}) => {
  const { tasks, isLoading, error, tasksActions } = useTasks();
  const [filter, setFilter] = useState<TaskFilterValue>("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewportRef, emblaApi] = useEmblaCarousel(options, [AutoScroll()]);
  const setRefs = useCallback(
    (el: HTMLDivElement | null) => {
      (containerRef as React.MutableRefObject<HTMLDivElement | null>).current =
        el;
      viewportRef(el);
    },
    [viewportRef],
  );
  useAutoScroll({
    containerRef,
    emblaApi,
    isPaused: !!editingTask,
  });

  const filteredTasks = useMemo(() => filterTasks(tasks, filter), [tasks, filter]);

  const handleEditSave = async (input: {
    title: string;
    description: string;
    priority: Task["priority"];
  }) => {
    if (!editingTask) return;
    await tasksActions.updateTask({
      ...editingTask,
      title: input.title,
      description: input.description,
      priority: input.priority,
    });
  };

  if (isLoading) {
    return <div className="task-list-loading">Loading...</div>;
  }

  if (error) {
    return <div className="task-list-error">Error: {error}</div>;
  }

  return (
    <div className="task-list">
      <TaskFilter value={filter} onChange={setFilter} />
      <TaskForm onSubmit={tasksActions.createTask} />
      <div className="task-list-carousel" ref={setRefs}>
        <div className="task-list-carousel-container">
          {filteredTasks.map((task) => (
            <div className="task-list-carousel-item" key={task.id}>
              <TaskItem
                task={task}
                tasksActions={tasksActions}
                onEdit={setEditingTask}
              />
            </div>
          ))}
        </div>
      </div>
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onSave={handleEditSave}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  );
};
