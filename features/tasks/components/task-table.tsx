"use client";

import { Pencil, Trash2, Flag, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { TASK_STATUS_COLORS, TASK_STATUS_LABELS, TASK_PRIORITY_COLORS, TASK_PRIORITY_LABELS } from "@/constants";
import { DUMMY_USERS } from "@/lib/dummy-data";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import type { Task } from "@/types";

type TaskTableProps = {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

export function TaskTable({ tasks, onEdit, onDelete }: TaskTableProps) {
  const user = useAuthStore((s) => s.user);

  if (tasks.length === 0) {
    return <EmptyState title="No tasks found" description="Adjust filters or create a new task." />;
  }

  return (
    <div className="overflow-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] text-sm">
        <thead className="bg-muted/50">
          <tr>
            {["Title", "Priority", "Status", "Assignee", "Due Date", ""].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {tasks.map((task) => {
            const assignee = DUMMY_USERS.find((u) => u.id === task.assigneeId);
            const isOverdue = task.status !== "completed" && new Date(task.dueDate) < new Date();
            const canModify = user?.role === "admin" || user?.id === task.createdBy;

            return (
              <tr key={task.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium truncate max-w-[280px]">{task.title}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[280px]">{task.description}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", TASK_PRIORITY_COLORS[task.priority])}>
                    <Flag className="size-2.5 mr-1" />
                    {TASK_PRIORITY_LABELS[task.priority]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", TASK_STATUS_COLORS[task.status])}>
                    {TASK_STATUS_LABELS[task.status]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {assignee ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={assignee.avatar}
                        alt={assignee.name}
                        className="size-6 rounded-full"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(assignee.name)}&background=6366f1&color=fff&size=32`;
                        }}
                      />
                      <span className="text-xs whitespace-nowrap">{assignee.name}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">Unassigned</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className={cn("flex items-center gap-1 text-xs", isOverdue ? "text-red-500 font-medium" : "text-muted-foreground")}>
                    <Calendar className="size-3" />
                    {task.dueDate}
                    {isOverdue && <span className="text-red-500">(overdue)</span>}
                  </div>
                </td>
                <td className="px-4 py-3">
                  {canModify && (
                    <div className="flex items-center gap-1 justify-end">
                      <button
                        onClick={() => onEdit(task)}
                        className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(task.id)}
                        className="rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
