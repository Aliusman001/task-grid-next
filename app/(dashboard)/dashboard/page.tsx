"use client";

import { FolderKanban, CheckSquare, Clock, TrendingUp } from "lucide-react";
import {
  StatsCard,
  TaskPieChart,
  ProjectsBarChart,
  ProductivityChart,
} from "@/features/dashboard";
import { StatCardSkeleton } from "@/components/ui/skeleton";
import { useProjectsStore } from "@/store/projects.store";
import { useTasksStore } from "@/store/tasks.store";
import { useAuthStore } from "@/store/auth.store";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const projects = useProjectsStore((s) => s.projects);
  const tasks = useTasksStore((s) => s.tasks);
  const user = useAuthStore((s) => s.user);

  const completed = tasks.filter((t) => t.status === "completed").length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;

  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Good {getGreeting()}, {user?.firstName ?? "there"} 👋
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with your projects today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard
          title="Total Projects"
          value={projects.length}
          subtitle={`${projects.filter((p) => p.status === "active").length} active`}
          icon={FolderKanban}
          iconColor="text-indigo-600"
          iconBg="bg-indigo-100 dark:bg-indigo-900/30"
          trend={{ value: 12, label: "vs last month" }}
        />
        <StatsCard
          title="Total Tasks"
          value={tasks.length}
          subtitle={`${inProgress} in progress`}
          icon={CheckSquare}
          iconColor="text-blue-600"
          iconBg="bg-blue-100 dark:bg-blue-900/30"
          trend={{ value: 8, label: "vs last month" }}
        />
        <StatsCard
          title="Completed"
          value={completed}
          subtitle={`${tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0}% completion rate`}
          icon={TrendingUp}
          iconColor="text-emerald-600"
          iconBg="bg-emerald-100 dark:bg-emerald-900/30"
          trend={{ value: 5, label: "vs last month" }}
        />
        <StatsCard
          title="Pending"
          value={pending}
          subtitle="Need attention"
          icon={Clock}
          iconColor="text-amber-600"
          iconBg="bg-amber-100 dark:bg-amber-900/30"
          trend={{ value: -3, label: "vs last month" }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h2 className="text-sm font-semibold mb-4">
            Task Status Distribution
          </h2>
          <TaskPieChart tasks={tasks} />
        </div>
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-sm">
          <h2 className="text-sm font-semibold mb-4">Tasks per Project</h2>
          <ProjectsBarChart projects={projects} tasks={tasks} />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <h2 className="text-sm font-semibold mb-4">
          Productivity Trend (8 Weeks)
        </h2>
        <ProductivityChart />
      </div>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}
