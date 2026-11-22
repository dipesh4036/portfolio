"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { triggerNoteReplay } from "./Note";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      aria-label="Switch between dark and light theme"
      onClick={() => setTheme(dark ? "light" : "dark")}
      onMouseEnter={() => triggerNoteReplay("01")}
      onFocus={() => triggerNoteReplay("01")}
      className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-hd hover:bg-hd hover:text-bg"
    >
      {mounted ? (dark ? "Dark" : "Light") : "Theme"}
    </button>
  );
}
