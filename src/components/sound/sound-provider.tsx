"use client";

import * as React from "react";
import useSound from "use-sound";

interface SoundContextValue {
  isMuted: boolean;
  setMuted: (muted: boolean) => void;
  toggleMute: () => void;
  playClick: () => void;
  playThemeSwitch: () => void;
}

const SoundContext = React.createContext<SoundContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "ui-sound-muted";
const SOUND_CHANGE_EVENT = "ui-sound-change";

function subscribeMute(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SOUND_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SOUND_CHANGE_EVENT, callback);
  };
}

function getMuteSnapshot(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getServerMuteSnapshot(): boolean {
  return false;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const isMuted = React.useSyncExternalStore(
    subscribeMute,
    getMuteSnapshot,
    getServerMuteSnapshot
  );

  const hasInteractedRef = React.useRef(false);

  const [play] = useSound("/sounds/ui-click.mp3", {
    volume: 0.2,
    interrupt: true,
    soundEnabled: !isMuted,
  });

  const [playTheme] = useSound("/sounds/theme-switch.mp3", {
    volume: 0.2,
    interrupt: true,
    soundEnabled: !isMuted,
  });

  React.useEffect(() => {
    const markInteracted = () => {
      hasInteractedRef.current = true;
    };

    window.addEventListener("pointerdown", markInteracted, { once: true });
    window.addEventListener("keydown", markInteracted, { once: true });
    return () => {
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("keydown", markInteracted);
    };
  }, []);

  const setMuted = React.useCallback((muted: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, String(muted));
    } catch {
      // Ignore storage errors in restricted environments
    }
    window.dispatchEvent(new Event(SOUND_CHANGE_EVENT));
  }, []);

  const toggleMute = React.useCallback(() => {
    hasInteractedRef.current = true;
    setMuted(!getMuteSnapshot());
  }, [setMuted]);

  const playClick = React.useCallback(() => {
    hasInteractedRef.current = true;
    if (getMuteSnapshot() || !hasInteractedRef.current) return;
    try {
      play();
    } catch {
      // Ignore playback errors if audio file is unavailable or blocked
    }
  }, [play]);

  const playThemeSwitch = React.useCallback(() => {
    hasInteractedRef.current = true;
    if (getMuteSnapshot() || !hasInteractedRef.current) return;
    try {
      playTheme();
    } catch {
      // Ignore playback errors if audio file is unavailable or blocked
    }
  }, [playTheme]);

  const value = React.useMemo(
    () => ({ isMuted, setMuted, toggleMute, playClick, playThemeSwitch }),
    [isMuted, setMuted, toggleMute, playClick, playThemeSwitch]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useUISound() {
  const context = React.useContext(SoundContext);
  if (!context) {
    throw new Error("useUISound must be used within a SoundProvider");
  }
  return context;
}
