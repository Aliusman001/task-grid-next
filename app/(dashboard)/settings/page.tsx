"use client";

import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/store/theme.store";
import { useAuthStore } from "@/store/auth.store";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { theme, setTheme } = useThemeStore();
  const user = useAuthStore((s) => s.user);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your preferences</p>
      </div>

      {/* Profile */}
      <section className="rounded-xl border border-border bg-card p-5 space-y-4">
        <h2 className="text-sm font-semibold">Profile</h2>
        {user && (
          <div className="flex items-center gap-4">
            <img
              src={user.image}
              alt={user.firstName}
              className="size-14 rounded-full object-cover ring-2 ring-border"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=6366f1&color=fff&size=56`;
              }}
            />
            <div>
              <p className="font-semibold">{user.firstName} {user.lastName}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 capitalize mt-1">
                {user.role}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Appearance */}
      <section className="rounded-xl border border-border bg-card p-5 space-y-4">
        <h2 className="text-sm font-semibold">Appearance</h2>
        <div className="flex gap-3">
          {(["light", "dark"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={cn(
                "flex flex-1 flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all",
                theme === t ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/20" : "border-border hover:border-muted-foreground/30"
              )}
            >
              {t === "light" ? <Sun className="size-5" /> : <Moon className="size-5" />}
              <span className="text-sm font-medium capitalize">{t}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
