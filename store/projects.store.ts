import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Project, ProjectStatus, CreateProjectInput, UpdateProjectInput } from "@/types";
import { DUMMY_PROJECTS } from "@/lib/dummy-data";

type ProjectsState = {
  projects: Project[];
  searchQuery: string;
  statusFilter: ProjectStatus | "all";
};

type ProjectsActions = {
  addProject: (input: CreateProjectInput, ownerId: number) => Project;
  updateProject: (id: string, input: UpdateProjectInput) => void;
  deleteProject: (id: string) => void;
  setSearchQuery: (q: string) => void;
  setStatusFilter: (s: ProjectStatus | "all") => void;
  getFilteredProjects: (state: ProjectsState) => Project[];
};

export const useProjectsStore = create<ProjectsState & ProjectsActions>()(
  persist(
    (set, get) => ({
      projects: DUMMY_PROJECTS,
      searchQuery: "",
      statusFilter: "all",

      addProject: (input, ownerId) => {
        const project: Project = {
          id: `proj-${Date.now()}`,
          ...input,
          ownerId,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ projects: [project, ...s.projects] }));
        return project;
      },

      updateProject: (id, input) =>
        set((s) => ({
          projects: s.projects.map((p) => (p.id === id ? { ...p, ...input } : p)),
        })),

      deleteProject: (id) =>
        set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),

      setSearchQuery: (q) => set({ searchQuery: q }),
      setStatusFilter: (s) => set({ statusFilter: s }),

      getFilteredProjects: (state) => {
        const { projects, searchQuery, statusFilter } = state;
        return projects.filter((p) => {
          const matchesSearch =
            !searchQuery ||
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesStatus = statusFilter === "all" || p.status === statusFilter;
          return matchesSearch && matchesStatus;
        });
      },
    }),
    {
      name: "tg-projects",
      partialize: (s) => ({ projects: s.projects }),
    }
  )
);
