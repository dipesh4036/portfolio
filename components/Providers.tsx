"use client";
import { ThemeProvider } from "next-themes";
import { NoteReplayProvider } from "./NoteReplayContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
      <NoteReplayProvider>{children}</NoteReplayProvider>
    </ThemeProvider>
  );
}
