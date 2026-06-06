"use client";

import { useState } from "react";
import type { Task } from "../types";

export function useTasks(): { tasks: Task[]; isLoading: boolean } {
  const [tasks] = useState<Task[]>([]);
  // TODO: fetch tasks via server actions or a data-fetching library
  return { tasks, isLoading: false };
}
