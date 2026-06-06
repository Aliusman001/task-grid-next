"use server";

import type { Task, CreateTaskInput, UpdateTaskInput } from "../types";
import type { ApiResponse } from "@/types";

export async function getTasks(): Promise<ApiResponse<Task[]>> {
  // TODO: implement
  throw new Error("Not implemented");
}

export async function createTask(
  input: CreateTaskInput
): Promise<ApiResponse<Task>> {
  // TODO: implement
  throw new Error("Not implemented");
}

export async function updateTask(
  id: string,
  input: UpdateTaskInput
): Promise<ApiResponse<Task>> {
  // TODO: implement
  throw new Error("Not implemented");
}

export async function deleteTask(id: string): Promise<ApiResponse<void>> {
  // TODO: implement
  throw new Error("Not implemented");
}
