"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type NoteId = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08";

type NoteReplayContextType = {
  replayCounts: Record<string, number>;
  triggerReplay: (id: NoteId | string) => void;
};

const NoteReplayContext = createContext<NoteReplayContextType>({
  replayCounts: {},
  triggerReplay: () => {},
});

export function NoteReplayProvider({ children }: { children: React.ReactNode }) {
  const [replayCounts, setReplayCounts] = useState<Record<string, number>>({});

  const triggerReplay = useCallback((id: NoteId | string) => {
    setReplayCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  }, []);

  return (
    <NoteReplayContext.Provider value={{ replayCounts, triggerReplay }}>
      {children}
    </NoteReplayContext.Provider>
  );
}

export function useNoteReplay(id: NoteId | string) {
  const { replayCounts, triggerReplay } = useContext(NoteReplayContext);
  return {
    replayKey: replayCounts[id] || 0,
    triggerReplay: () => triggerReplay(id),
  };
}
