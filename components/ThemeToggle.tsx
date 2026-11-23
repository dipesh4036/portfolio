"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useNoteReplay } from "./NoteReplayContext";
import { Chip } from "./ui/Chip";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { triggerReplay } = useNoteReplay("01");

  useEffect(() => setMounted(true), []);
  const dark = resolvedTheme === "dark";

  return (
    <Chip
      variant="outline"
      aria-label="Switch between dark and light theme"
      onClick={() => setTheme(dark ? "light" : "dark")}
      onMouseEnter={triggerReplay}
      className="min-w-[4.5rem]"
    >
      <span className="min-w-[3rem] text-center">
        {mounted ? (dark ? "Dark" : "Light") : "Theme"}
      </span>
    </Chip>
  );
}
