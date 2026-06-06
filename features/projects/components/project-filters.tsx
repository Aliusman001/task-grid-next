"use client";

import { SearchBar } from "@/components/ui/search-bar";
import { Select } from "@/components/ui/select";
import type { ProjectStatus } from "@/types";

type ProjectFiltersProps = {
  searchQuery: string;
  statusFilter: ProjectStatus | "all";
  onSearchChange: (q: string) => void;
  onStatusChange: (s: ProjectStatus | "all") => void;
};

export function ProjectFilters({
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <SearchBar
        value={searchQuery}
        onChange={onSearchChange}
        placeholder="Search projects…"
        className="flex-1"
      />
      <Select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as ProjectStatus | "all")}
        className="w-full sm:w-40"
      >
        <option value="all">All statuses</option>
        <option value="active">Active</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </Select>
    </div>
  );
}
