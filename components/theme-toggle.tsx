"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      aria-label="Toggle theme"
      variant="outline"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title="Toggle theme"
      className="relative cursor-pointer transition-all duration-200 hover:scale-105 hover:bg-accent hover:text-accent-foreground active:scale-95 motion-reduce:transform-none"
    >
      <Sun className="size-4 rotate-90 scale-0 transition-all duration-200 dark:rotate-0 dark:scale-100 motion-reduce:transition-none" />
      <Moon className="absolute size-4 rotate-0 scale-100 transition-all duration-200 dark:-rotate-90 dark:scale-0 motion-reduce:transition-none" />
    </Button>
  );
}
