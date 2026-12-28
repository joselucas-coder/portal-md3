"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Alternar tema"
      title="Alternar modo claro/escuro"
      className="cursor-pointer p-1 text-foreground transition-colors hover:text-brand"
    >
      <Sun className="hidden h-4 w-4 dark:block" strokeWidth={1.5} />
      <Moon className="block h-4 w-4 dark:hidden" strokeWidth={1.5} />
    </button>
  );
}