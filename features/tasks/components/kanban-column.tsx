"use client";

import { Droppable, Draggable } from "@hello-pangea/dnd";
import { Plus } from "lucide-react";
import { TaskCard } from "./task-card";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

type KanbanColumnProps = {
  id: string;
  label: string;
  tasks: Task[];
  color: string;
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
};

export function KanbanColumn({
  id,
  label,
  tasks,
  color,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: KanbanColumnProps) {
  return (
    <div className="flex flex-col w-72 shrink-0 rounded-xl border border-border bg-muted/30">
      {/* Column header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className={cn("size-2 rounded-full", color)} />
          <span className="text-sm font-semibold">{label}</span>
          <span className="flex items-center justify-center size-5 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={onAddTask}
          className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          title="Add task"
        >
          <Plus className="size-4" />
        </button>
      </div>

      {/* Droppable area */}
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={cn(
              "flex flex-col gap-2.5 p-3 flex-1 min-h-50 transition-colors rounded-b-xl",
              snapshot.isDraggingOver && "bg-indigo-50/50 dark:bg-indigo-950/20"
            )}
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(draggableProvided, draggableSnapshot) => {
                  const { style, ...restDraggableProps } = draggableProvided.draggableProps;
                  return (
                    <div
                      ref={draggableProvided.innerRef}
                      {...restDraggableProps}
                      {...draggableProvided.dragHandleProps}
                      style={style as React.CSSProperties}
                    >
                      <TaskCard
                        task={task}
                        onEdit={onEditTask}
                        onDelete={onDeleteTask}
                        isDragging={draggableSnapshot.isDragging}
                      />
                    </div>
                  );
                }}
              </Draggable>
            ))}
            {provided.placeholder}
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
                <p className="text-xs text-muted-foreground">Drop tasks here</p>
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
