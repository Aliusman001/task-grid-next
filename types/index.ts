export type ApiResponse<T> = { data: T; error?: never } | { data?: never; error: string };

export type Role = "admin" | "user";

export type User = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  token: string;
  role: Role;
};

export type ProjectStatus = "active" | "pending" | "completed";

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  createdAt: string;
  ownerId: number;
  taskCount?: number;
};

export type CreateProjectInput = Pick<Project, "name" | "description" | "status">;
export type UpdateProjectInput = Partial<CreateProjectInput>;

export type TaskStatus = "pending" | "in-progress" | "completed";
export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  assigneeId: number | null;
  projectId: string;
  createdAt: string;
  createdBy: number;
};

export type CreateTaskInput = Pick<Task, "title" | "description" | "priority" | "status" | "dueDate" | "assigneeId" | "projectId">;
export type UpdateTaskInput = Partial<CreateTaskInput>;

export type DummyUser = {
  id: number;
  name: string;
  avatar: string;
};

export type ViewMode = "kanban" | "table" | "card";
export type Theme = "light" | "dark";
