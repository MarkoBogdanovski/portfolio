"use client";

import { Button } from "@/components/ui/button";
import {
  MoonPhosphorIcon,
  SunPhosphorIcon,
} from "@/components/monograph-icons";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      type="button"
      size="icon"
      aria-label="Toggle color theme"
      className="size-9 rounded-full transition-colors duration-300 ease-monograph hover:bg-secondary active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunPhosphorIcon className="size-4 text-foreground dark:hidden" />
      <MoonPhosphorIcon className="hidden size-4 text-foreground dark:block" />
    </Button>
  );
}
