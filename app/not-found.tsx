import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="space-y-2">
        <p className="text-8xl font-black text-indigo-600/20 dark:text-indigo-400/20">404</p>
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="text-muted-foreground max-w-xs">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Link href="/">
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <Home className="size-4 mr-2" />
          Back to dashboard
        </Button>
      </Link>
    </div>
  );
}
