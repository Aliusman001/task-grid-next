"use client";

import { Calendar, Flag, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import {
  TASK_PRIORITY_LABELS,
  TASK_PRIORITY_COLORS,
  TASK_STATUS_LABELS,
  TASK_STATUS_COLORS,
} from "@/constants";
import { DUMMY_USERS } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";
import { useAuthStore } from "@/store/auth.store";

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  isDragging?: boolean;
};

export function TaskCard({ task, onEdit, onDelete, isDragging }: TaskCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const user = useAuthStore((s) => s.user);
  const canModify = user?.role === "admin" || user?.id === task.createdBy;
  const assignee = DUMMY_USERS.find((u) => u.id === task.assigneeId);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isOverdue = task.status !== "completed" && new Date(task.dueDate) < new Date();

  return (
    <div
      className={cn(
        "group flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all",
        isDragging && "rotate-1 shadow-xl opacity-90",
        !isDragging && "hover:shadow-md"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug line-clamp-2">{task.title}</p>
        {canModify && (
          <div ref={menuRef} className="relative shrink-0">
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground opacity-0 group-hover:opacity-100 transition-all"
            >
              <MoreVertical className="size-3.5" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-full mt-1 w-32 rounded-xl border border-border bg-card shadow-xl z-20 overflow-hidden">
                <button
                  onClick={() => { onEdit(task); setMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs hover:bg-muted transition-colors"
                >
                  <Pencil className="size-3 text-muted-foreground" /> Edit
                </button>
                <button
                  onClick={() => { onDelete(task.id); setMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="size-3" /> Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", TASK_PRIORITY_COLORS[task.priority])}>
          <Flag className="size-2.5 mr-1" />
          {TASK_PRIORITY_LABELS[task.priority]}
        </span>
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-border/50">
        <div className={cn("flex items-center gap-1 text-xs", isOverdue ? "text-red-500" : "text-muted-foreground")}>
          <Calendar className="size-3" />
          <span>{task.dueDate}</span>
        </div>
        {assignee && (
          <img
            src={assignee.avatar}
            alt={assignee.name}
            title={assignee.name}
            className="size-6 rounded-full object-cover ring-1 ring-border"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(assignee.name)}&background=6366f1&color=fff&size=32`;
            }}
          />
        )}
      </div>
    </div>
  );
}
