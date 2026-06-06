"use client";

import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CHART_COLORS } from "@/constants";
import type { Task } from "@/types";

type TaskPieChartProps = {
  tasks: Task[];
};

export function TaskPieChart({ tasks }: TaskPieChartProps) {
  const data = [
    {
      name: "Pending",
      value: tasks.filter((t) => t.status === "pending").length,
      fill: CHART_COLORS.pending,
    },
    {
      name: "In Progress",
      value: tasks.filter((t) => t.status === "in-progress").length,
      fill: CHART_COLORS["in-progress"],
    },
    {
      name: "Completed",
      value: tasks.filter((t) => t.status === "completed").length,
      fill: CHART_COLORS.completed,
    },
  ].filter((d) => d.value > 0);

  if (tasks.length === 0) {
    return (
      <div className="flex items-center justify-center h-55 text-sm text-muted-foreground">
        No task data yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
          stroke="transparent"
        />
        <Tooltip
          contentStyle={{
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: "var(--card)",
            color: "var(--foreground)",
          }}
          formatter={(value) => [`${value} tasks`]}
        />
        <Legend iconType="circle" iconSize={8} />
      </PieChart>
    </ResponsiveContainer>
  );
}
