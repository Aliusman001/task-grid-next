import { cn } from "@/lib/utils";

type LoaderProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
};

const sizes = { sm: "size-4 border-2", md: "size-7 border-2", lg: "size-12 border-[3px]" };

export function Loader({ size = "md", className, label }: LoaderProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div
        className={cn(
          "animate-spin rounded-full border-border border-t-indigo-600",
          sizes[size]
        )}
        role="status"
        aria-label={label ?? "Loading"}
      />
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
    </div>
  );
}

export function FullPageLoader({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader size="lg" label={label} />
    </div>
  );
}
