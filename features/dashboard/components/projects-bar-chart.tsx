"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { Project, Task } from "@/types";

type ProjectsBarChartProps = {
  projects: Project[];
  tasks: Task[];
};

export function ProjectsBarChart({ projects, tasks }: ProjectsBarChartProps) {
  const data = projects.slice(0, 6).map((p) => {
    const projectTasks = tasks.filter((t) => t.projectId === p.id);
    return {
      name: p.name.length > 12 ? p.name.slice(0, 12) + "…" : p.name,
      total: projectTasks.length,
      completed: projectTasks.filter((t) => t.status === "completed").length,
      pending: projectTasks.filter((t) => t.status === "pending").length,
    };
  });

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }} barSize={14}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", background: "var(--card)", color: "var(--foreground)" }}
        />
        <Legend iconType="circle" iconSize={8} />
        <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
        <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
