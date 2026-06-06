"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import { KanbanBoard, TaskForm, TaskFilters, TaskTable, TaskCard } from "@/features/tasks";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { useTasksStore } from "@/store/tasks.store";
import { useAuthStore } from "@/store/auth.store";
import type { Task, TaskStatus, CreateTaskInput } from "@/types";

export default function TasksPage() {
  const [mounted, setMounted] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("pending");

  useEffect(() => setMounted(true), []);

  const {
    tasks,
    searchQuery,
    priorityFilter,
    statusFilter,
    projectFilter,
    viewMode,
    addTask,
    updateTask,
    deleteTask,
    setSearchQuery,
    setPriorityFilter,
    setStatusFilter,
    setProjectFilter,
    setViewMode,
    getFilteredTasks,
  } = useTasksStore();

  const user = useAuthStore((s) => s.user);

  const filteredTasks = getFilteredTasks(useTasksStore.getState());

  const openAdd = (status?: TaskStatus) => {
    setDefaultStatus(status ?? "pending");
    setEditTask(null);
    setFormOpen(true);
  };

  const handleCreate = (data: CreateTaskInput) => {
    addTask(data, user?.id ?? 1);
    toast.success("Task created!");
  };

  const handleUpdate = (data: CreateTaskInput) => {
    if (editTask) {
      updateTask(editTask.id, data);
      setEditTask(null);
      toast.success("Task updated!");
    }
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteTask(deleteId);
      setDeleteId(null);
      toast.success("Task deleted");
    }
  };

  const handleEdit = (task: Task) => {
    setEditTask(task);
    setFormOpen(true);
  };

  const handleDeleteRequest = (id: string) => setDeleteId(id);

  if (!mounted) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 bg-muted rounded animate-pulse" />
        <div className="h-10 w-full bg-muted rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Tasks</h1>
          <p className="text-sm text-muted-foreground">{tasks.length} total tasks</p>
        </div>
        <Button onClick={() => openAdd()} className="bg-indigo-600 hover:bg-indigo-700 text-white shrink-0">
          <Plus className="size-4 mr-1.5" />
          New task
        </Button>
      </div>

      <TaskFilters
        searchQuery={searchQuery}
        priorityFilter={priorityFilter}
        statusFilter={statusFilter}
        projectFilter={projectFilter}
        viewMode={viewMode}
        onSearchChange={setSearchQuery}
        onPriorityChange={setPriorityFilter}
        onStatusChange={setStatusFilter}
        onProjectChange={setProjectFilter}
        onViewModeChange={setViewMode}
      />

      {filteredTasks.length === 0 && viewMode !== "kanban" ? (
        <EmptyState
          title="No tasks found"
          description="Adjust filters or create a new task."
          actionLabel="New task"
          onAction={() => openAdd()}
        />
      ) : viewMode === "kanban" ? (
        <KanbanBoard
          tasks={filteredTasks}
          onAddTask={openAdd}
          onEditTask={handleEdit}
          onDeleteTask={handleDeleteRequest}
        />
      ) : viewMode === "table" ? (
        <TaskTable tasks={filteredTasks} onEdit={handleEdit} onDelete={handleDeleteRequest} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDeleteRequest}
            />
          ))}
        </div>
      )}

      <TaskForm
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditTask(null); }}
        onSubmit={editTask ? handleUpdate : handleCreate}
        task={editTask}
        defaultProjectId={undefined}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete task?"
        description="This will permanently delete the task."
      />
    </div>
  );
}
