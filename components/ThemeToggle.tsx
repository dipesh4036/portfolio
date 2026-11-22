"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { triggerNoteReplay } from "./Note";
import { Chip } from "./ui/Chip";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = resolvedTheme === "dark";

  return (
    <Chip
      variant="outline"
      aria-label="Switch between dark and light theme"
      onClick={() => setTheme(dark ? "light" : "dark")}
      onMouseEnter={() => triggerNoteReplay("01")}
      onFocus={() => triggerNoteReplay("01")}
    >
      {mounted ? (dark ? "Dark" : "Light") : "Theme"}
    </Chip>
  );
}
