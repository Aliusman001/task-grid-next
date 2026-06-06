import type { Task } from "../types";

type Props = {
  tasks: Task[];
};

export function TaskList({ tasks }: Props) {
  if (tasks.length === 0) {
    return <p className="text-muted-foreground text-sm">No tasks yet.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <li key={task.id} className="rounded-md border p-3">
          <p className="font-medium">{task.title}</p>
          <p className="text-muted-foreground text-xs">{task.status}</p>
        </li>
      ))}
    </ul>
  );
}
