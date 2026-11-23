"use client";

import { useNoteReplay, NoteId } from "./NoteReplayContext";

export function ReplayTarget({
  id,
  children,
  className,
}: {
  id: NoteId | string;
  children: React.ReactNode;
  className?: string;
}) {
  const { triggerReplay } = useNoteReplay(id);

  return (
    <div
      className={className}
      onMouseEnter={triggerReplay}
      onFocusCapture={triggerReplay}
    >
      {children}
    </div>
  );
}
