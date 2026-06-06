"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import { ProjectCard, ProjectForm, ProjectFilters } from "@/features/projects";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { CardSkeleton } from "@/components/ui/skeleton";
import { useProjectsStore } from "@/store/projects.store";
import { useTasksStore } from "@/store/tasks.store";
import { useAuthStore } from "@/store/auth.store";
import type { Project, ProjectStatus, CreateProjectInput } from "@/types";
import { useEffect } from "react";

export default function ProjectsPage() {
  const [mounted, setMounted] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const { projects, searchQuery, statusFilter, addProject, updateProject, deleteProject, setSearchQuery, setStatusFilter, getFilteredProjects } =
    useProjectsStore();
  const tasks = useTasksStore((s) => s.tasks);
  const user = useAuthStore((s) => s.user);

  const filtered = getFilteredProjects(useProjectsStore.getState());

  const handleCreate = (data: CreateProjectInput) => {
    addProject(data, user?.id ?? 1);
    toast.success("Project created!");
  };

  const handleEdit = (project: Project) => {
    setEditProject(project);
    setFormOpen(true);
  };

  const handleUpdate = (data: CreateProjectInput) => {
    if (editProject) {
      updateProject(editProject.id, data);
      setEditProject(null);
      toast.success("Project updated!");
    }
  };

  const handleDelete = () => {
    if (deleteId) {
      deleteProject(deleteId);
      setDeleteId(null);
      toast.success("Project deleted");
    }
  };

  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const displayProjects = getFilteredProjects({ projects, searchQuery, statusFilter } as Parameters<typeof getFilteredProjects>[0]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-sm text-muted-foreground">{projects.length} total projects</p>
        </div>
        {(user?.role === "admin") && (
          <Button
            onClick={() => { setEditProject(null); setFormOpen(true); }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Plus className="size-4 mr-1.5" />
            New project
          </Button>
        )}
      </div>

      <ProjectFilters
        searchQuery={searchQuery}
        statusFilter={statusFilter as ProjectStatus | "all"}
        onSearchChange={setSearchQuery}
        onStatusChange={setStatusFilter}
      />

      {displayProjects.length === 0 ? (
        <EmptyState
          title="No projects found"
          description={searchQuery || statusFilter !== "all" ? "Try adjusting your filters." : "Create your first project to get started."}
          actionLabel={user?.role === "admin" ? "New project" : undefined}
          onAction={user?.role === "admin" ? () => setFormOpen(true) : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {displayProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              taskCount={tasks.filter((t) => t.projectId === project.id).length}
              onEdit={handleEdit}
              onDelete={(id) => setDeleteId(id)}
            />
          ))}
        </div>
      )}

      <ProjectForm
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditProject(null); }}
        onSubmit={editProject ? handleUpdate : handleCreate}
        project={editProject}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete project?"
        description="This will permanently delete the project. All tasks in this project will remain but lose their project reference."
      />
    </div>
  );
}
