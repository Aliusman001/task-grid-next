import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Task, TaskStatus, TaskPriority, CreateTaskInput, UpdateTaskInput, ViewMode } from "@/types";
import { DUMMY_TASKS } from "@/lib/dummy-data";

type TasksState = {
  tasks: Task[];
  searchQuery: string;
  priorityFilter: TaskPriority | "all";
  statusFilter: TaskStatus | "all";
  projectFilter: string;
  viewMode: ViewMode;
};

type TasksActions = {
  addTask: (input: CreateTaskInput, createdBy: number) => Task;
  updateTask: (id: string, input: UpdateTaskInput) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStatus: TaskStatus) => void;
  setSearchQuery: (q: string) => void;
  setPriorityFilter: (p: TaskPriority | "all") => void;
  setStatusFilter: (s: TaskStatus | "all") => void;
  setProjectFilter: (p: string) => void;
  setViewMode: (v: ViewMode) => void;
  getFilteredTasks: (state: TasksState) => Task[];
};

export const useTasksStore = create<TasksState & TasksActions>()(
  persist(
    (set, get) => ({
      tasks: DUMMY_TASKS,
      searchQuery: "",
      priorityFilter: "all",
      statusFilter: "all",
      projectFilter: "all",
      viewMode: "kanban",

      addTask: (input, createdBy) => {
        const task: Task = {
          id: `task-${Date.now()}`,
          ...input,
          createdBy,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ tasks: [task, ...s.tasks] }));
        return task;
      },

      updateTask: (id, input) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...input } : t)),
        })),

      deleteTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      moveTask: (taskId, newStatus) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)),
        })),

      setSearchQuery: (q) => set({ searchQuery: q }),
      setPriorityFilter: (p) => set({ priorityFilter: p }),
      setStatusFilter: (s) => set({ statusFilter: s }),
      setProjectFilter: (p) => set({ projectFilter: p }),
      setViewMode: (v) => set({ viewMode: v }),

      getFilteredTasks: (state) => {
        const { tasks, searchQuery, priorityFilter, statusFilter, projectFilter } = state;
        return tasks.filter((t) => {
          const q = searchQuery.toLowerCase();
          const matchesSearch =
            !searchQuery ||
            t.title.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q);
          const matchesPriority = priorityFilter === "all" || t.priority === priorityFilter;
          const matchesStatus = statusFilter === "all" || t.status === statusFilter;
          const matchesProject = projectFilter === "all" || t.projectId === projectFilter;
          return matchesSearch && matchesPriority && matchesStatus && matchesProject;
        });
      },
    }),
    {
      name: "tg-tasks",
      partialize: (s) => ({ tasks: s.tasks }),
    }
  )
);
