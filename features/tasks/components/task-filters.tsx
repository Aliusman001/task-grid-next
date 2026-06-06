"use client";

import { LayoutGrid, List, Table2 } from "lucide-react";
import { SearchBar } from "@/components/ui/search-bar";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useProjectsStore } from "@/store/projects.store";
import type { TaskStatus, TaskPriority, ViewMode } from "@/types";

type TaskFiltersProps = {
  searchQuery: string;
  priorityFilter: TaskPriority | "all";
  statusFilter: TaskStatus | "all";
  projectFilter: string;
  viewMode: ViewMode;
  onSearchChange: (q: string) => void;
  onPriorityChange: (p: TaskPriority | "all") => void;
  onStatusChange: (s: TaskStatus | "all") => void;
  onProjectChange: (p: string) => void;
  onViewModeChange: (v: ViewMode) => void;
};

const viewModes: Array<{ mode: ViewMode; icon: typeof LayoutGrid }> = [
  { mode: "kanban", icon: LayoutGrid },
  { mode: "table", icon: Table2 },
  { mode: "card", icon: List },
];

export function TaskFilters({
  searchQuery,
  priorityFilter,
  statusFilter,
  projectFilter,
  viewMode,
  onSearchChange,
  onPriorityChange,
  onStatusChange,
  onProjectChange,
  onViewModeChange,
}: TaskFiltersProps) {
  const projects = useProjectsStore((s) => s.projects);

  return (
    <div className="flex flex-col lg:flex-row gap-3">
      <SearchBar value={searchQuery} onChange={onSearchChange} placeholder="Search tasks…" className="flex-1" />

      <div className="flex flex-wrap gap-2">
        <Select
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value as TaskPriority | "all")}
          className="w-36"
        >
          <option value="all">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </Select>

        <Select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as TaskStatus | "all")}
          className="w-36"
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </Select>

        <Select
          value={projectFilter}
          onChange={(e) => onProjectChange(e.target.value)}
          className="w-40"
        >
          <option value="all">All projects</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </Select>

        <div className="flex items-center rounded-lg border border-border overflow-hidden">
          {viewModes.map(({ mode, icon: Icon }) => (
            <button
              key={mode}
              onClick={() => onViewModeChange(mode)}
              title={mode.charAt(0).toUpperCase() + mode.slice(1)}
              className={cn(
                "flex items-center justify-center p-2.5 transition-colors",
                viewMode === mode ? "bg-indigo-600 text-white" : "text-muted-foreground hover:bg-muted"
              )}
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
