"use client";

import { Calendar, MoreVertical, Pencil, Trash2, CheckSquare } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PROJECT_STATUS_LABELS, PROJECT_STATUS_COLORS } from "@/constants";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";

type ProjectCardProps = {
  project: Project;
  taskCount: number;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
};

const statusVariantMap: Record<string, "success" | "warning" | "info"> = {
  active: "success",
  pending: "warning",
  completed: "info",
};

export function ProjectCard({ project, taskCount, onEdit, onDelete }: ProjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const user = useAuthStore((s) => s.user);
  const canModify = user?.role === "admin" || user?.id === project.ownerId;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const formattedDate = new Date(project.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="group relative flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground truncate leading-tight">{project.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{project.description}</p>
        </div>
        {canModify && (
          <div ref={menuRef} className="relative shrink-0">
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground opacity-0 group-hover:opacity-100 transition-all"
            >
              <MoreVertical className="size-4" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-full mt-1 w-36 rounded-xl border border-border bg-card shadow-xl z-20 overflow-hidden">
                <button
                  onClick={() => { onEdit(project); setMenuOpen(false); }}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-sm hover:bg-muted transition-colors"
                >
                  <Pencil className="size-3.5 text-muted-foreground" /> Edit
                </button>
                <button
                  onClick={() => { onDelete(project.id); setMenuOpen(false); }}
                  className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="size-3.5" /> Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Badge variant={statusVariantMap[project.status]}>
          {PROJECT_STATUS_LABELS[project.status]}
        </Badge>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <CheckSquare className="size-3.5" />
          <span>{taskCount} tasks</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-muted-foreground border-t border-border pt-3">
        <Calendar className="size-3.5" />
        <span>Created {formattedDate}</span>
      </div>
    </div>
  );
}
