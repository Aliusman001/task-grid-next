"use client";

import { Menu, Moon, Sun, Bell } from "lucide-react";
import { useThemeStore } from "@/store/theme.store";
import { ProfileDropdown } from "./profile-dropdown";

type NavbarProps = {
  onToggleSidebar: () => void;
  title?: string;
};

export function Navbar({ onToggleSidebar, title }: NavbarProps) {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-background/95 backdrop-blur px-4 lg:px-6">
      <button
        onClick={onToggleSidebar}
        className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors lg:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="size-5" />
      </button>

      <div className="flex-1">
        {title && <h1 className="text-base font-semibold hidden sm:block">{title}</h1>}
      </div>

      <div className="flex items-center gap-1">
        <button
          className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Notifications"
        >
          <Bell className="size-4.5" />
          <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-red-500" />
        </button>

        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="size-4.5" /> : <Moon className="size-4.5" />}
        </button>

        <ProfileDropdown />
      </div>
    </header>
  );
}
