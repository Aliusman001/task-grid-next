"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DUMMY_USERS } from "@/lib/dummy-data";
import { useProjectsStore } from "@/store/projects.store";
import type { Task, CreateTaskInput } from "@/types";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(120),
  description: z.string().min(5, "Description required").max(500),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["pending", "in-progress", "completed"]),
  dueDate: z.string().min(1, "Due date is required"),
  assigneeId: z.string().optional(),
  projectId: z.string().min(1, "Project is required"),
});

type FormData = z.infer<typeof schema>;

type TaskFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTaskInput) => void;
  task?: Task | null;
  defaultProjectId?: string;
};

export function TaskForm({ isOpen, onClose, onSubmit, task, defaultProjectId }: TaskFormProps) {
  const isEdit = !!task;
  const projects = useProjectsStore((s) => s.projects);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      status: "pending",
      priority: "medium",
      assigneeId: "",
      projectId: defaultProjectId ?? "",
    },
  });

  useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
        assigneeId: task.assigneeId != null ? String(task.assigneeId) : "",
        projectId: task.projectId,
      });
    } else {
      reset({
        title: "",
        description: "",
        priority: "medium",
        status: "pending",
        dueDate: "",
        assigneeId: "",
        projectId: defaultProjectId ?? projects[0]?.id ?? "",
      });
    }
  }, [task, reset, defaultProjectId, projects]);

  const handleFormSubmit = (data: FormData) => {
    onSubmit({
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: data.status,
      dueDate: data.dueDate,
      assigneeId: data.assigneeId ? Number(data.assigneeId) : null,
      projectId: data.projectId,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? "Edit task" : "New task"} size="md">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="space-y-1">
          <label className="text-sm font-medium">Title</label>
          <Input {...register("title")} placeholder="Task title…" aria-invalid={!!errors.title} className="h-10" />
          {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Description</label>
          <textarea
            {...register("description")}
            placeholder="What needs to be done?"
            rows={3}
            className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-input/30 resize-none"
          />
          {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select label="Priority" {...register("priority")} error={errors.priority?.message}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
          <Select label="Status" {...register("status")} error={errors.status?.message}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-sm font-medium">Due date</label>
            <Input {...register("dueDate")} type="date" aria-invalid={!!errors.dueDate} className="h-9" />
            {errors.dueDate && <p className="text-xs text-destructive">{errors.dueDate.message}</p>}
          </div>
          <Select label="Assignee" {...register("assigneeId")}>
            <option value="">Unassigned</option>
            {DUMMY_USERS.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </Select>
        </div>

        <Select label="Project" {...register("projectId")} error={errors.projectId?.message}>
          <option value="">Select project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </Select>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white" disabled={isSubmitting}>
            {isEdit ? "Save changes" : "Create task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
