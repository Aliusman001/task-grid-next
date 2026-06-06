"use client";

import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { KanbanColumn } from "./kanban-column";
import { useTasksStore } from "@/store/tasks.store";
import type { Task, TaskStatus } from "@/types";

const COLUMNS = [
  { id: "pending", label: "Pending", color: "bg-amber-400" },
  { id: "in-progress", label: "In Progress", color: "bg-indigo-500" },
  { id: "completed", label: "Completed", color: "bg-emerald-500" },
];

type KanbanBoardProps = {
  tasks: Task[];
  onAddTask: (defaultStatus?: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
};

export function KanbanBoard({ tasks, onAddTask, onEditTask, onDeleteTask }: KanbanBoardProps) {
  const moveTask = useTasksStore((s) => s.moveTask);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    if (destination.droppableId !== result.source.droppableId) {
      moveTask(draggableId, destination.droppableId as TaskStatus);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            label={col.label}
            color={col.color}
            tasks={tasks.filter((t) => t.status === col.id)}
            onAddTask={() => onAddTask(col.id as TaskStatus)}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
