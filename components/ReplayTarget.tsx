"use client";

import { triggerNoteReplay } from "./Note";

export function ReplayTarget({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={className}
      onMouseEnter={() => triggerNoteReplay(id)}
      onFocusCapture={() => triggerNoteReplay(id)}
    >
      {children}
    </div>
  );
}
