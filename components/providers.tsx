"use client";

import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { useThemeStore } from "@/store/theme.store";

export function Providers({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          className: "!bg-card !text-foreground !border !border-border !shadow-lg",
          duration: 3500,
        }}
      />
    </>
  );
}
