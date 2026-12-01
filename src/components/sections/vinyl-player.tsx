"use client";

import * as React from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { cn } from "@/lib/utils";

interface Track {
  id: string;
  title: string;
  src: string;
}

const TRACKS: readonly Track[] = [
  {
    id: "ethereal-dream",
    title: "Ethereal Dream - Abstract Chill",
    src: "/music/ethereal-dream.mp3",
  },
  {
    id: "lofi-sea",
    title: "Lofi Sea",
    src: "/music/lofi-sea.mp3",
  },
  {
    id: "night-coffee-shop",
    title: "Night Coffee Shop",
    src: "/music/night-coffee-shop.mp3",
  },
];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VinylPlayer() {
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const shouldPlayRef = React.useRef(false);

  const [trackIndex, setTrackIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const currentTrack = TRACKS[trackIndex];

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.5;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
      setErrorMessage(null);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      shouldPlayRef.current = true;
      setTrackIndex((prev) => (prev + 1) % TRACKS.length);
    };

    const handleError = () => {
      shouldPlayRef.current = false;
      setIsPlaying(false);
      setErrorMessage(`Audio file unavailable (${currentTrack.src})`);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, [currentTrack.src]);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setCurrentTime(0);
    setDuration(0);
    setErrorMessage(null);
    audio.load();

    if (shouldPlayRef.current) {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          shouldPlayRef.current = false;
          setIsPlaying(false);
          setErrorMessage(`Unable to play audio (${currentTrack.src})`);
        });
    }
  }, [currentTrack.src]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      shouldPlayRef.current = false;
      setIsPlaying(false);
      return;
    }

    try {
      setErrorMessage(null);
      shouldPlayRef.current = true;
      await audio.play();
      setIsPlaying(true);
    } catch {
      shouldPlayRef.current = false;
      setIsPlaying(false);
      setErrorMessage(`Unable to play audio (${currentTrack.src})`);
    }
  };

  const handlePrevious = () => {
    shouldPlayRef.current = isPlaying;
    setTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleNext = () => {
    shouldPlayRef.current = isPlaying;
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <section
      aria-label="Music player"
      className="w-full border-b-[length:var(--border-width)] border-dashed border-border"
    >
      <audio ref={audioRef} src={currentTrack.src} preload="metadata" />

      <Container className="p-0 md:p-0">
        <GridBorder className="flex flex-col gap-[24px] p-[var(--padding-desktop)] min-[460px]:flex-row min-[460px]:items-center">
          {/* Vinyl Record + Tonearm */}
          <div className="relative size-[112px] shrink-0 select-none">
            <div
              className="relative flex size-[112px] items-center justify-center rounded-full border border-neutral-800 bg-[#111111] animate-[vinyl-spin_4s_linear_infinite] motion-reduce:animate-none"
              style={{
                animationPlayState: isPlaying ? "running" : "paused",
                backgroundImage:
                  "repeating-radial-gradient(circle at center, #1b1b1b 0px, #1b1b1b 2px, #0b0b0b 3px, #0b0b0b 4px)",
              }}
            >
              {/* Subtle light sheen across grooves */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  backgroundImage:
                    "conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.09) 30deg, transparent 65deg, transparent 180deg, rgba(255,255,255,0.07) 210deg, transparent 245deg)",
                }}
              />

              {/* Center label */}
              <div className="relative flex size-[36px] items-center justify-center rounded-full border border-neutral-700 bg-neutral-900">
                <div className="size-2 rounded-full bg-background" />
              </div>
            </div>

            {/* Animated Tonearm */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -top-1 -right-2 z-10 h-[72px] w-[28px] origin-[20px_8px] transition-transform duration-500 ease-in-out motion-reduce:transition-none",
                isPlaying ? "rotate-[18deg]" : "-rotate-[10deg]"
              )}
            >
              <svg
                viewBox="0 0 28 72"
                fill="none"
                className="size-full text-neutral-400 dark:text-neutral-300"
              >
                {/* Pivot base */}
                <circle
                  cx="20"
                  cy="8"
                  r="5.5"
                  className="fill-neutral-300 stroke-neutral-500 dark:fill-neutral-700 dark:stroke-neutral-400"
                  strokeWidth="1.2"
                />
                {/* Arm shaft */}
                <path
                  d="M20 8 L17 44 L10 58"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cartridge headshell */}
                <rect
                  x="6"
                  y="56"
                  width="6"
                  height="9"
                  rx="1"
                  transform="rotate(24 9 60)"
                  className="fill-neutral-700 dark:fill-neutral-200"
                />
              </svg>
            </div>
          </div>

          {/* Track Details, Controls & Progress */}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {isPlaying ? "NOW PLAYING" : "PAUSED"}
              </span>
              <h3 className="truncate font-sans text-[16px] font-medium leading-snug text-foreground">
                {currentTrack.title}
              </h3>
            </div>

            <div className="flex items-center gap-[16px]">
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous track"
                className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <SkipBack className="size-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? "Pause track" : "Play track"}
                className="inline-flex size-[44px] shrink-0 items-center justify-center rounded-full border border-border bg-foreground text-background transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {isPlaying ? (
                  <Pause className="size-4 fill-current" aria-hidden="true" />
                ) : (
                  <Play
                    className="size-4 translate-x-[1px] fill-current"
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next track"
                className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <SkipForward className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="relative flex h-[3px] w-full items-center rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-foreground transition-[width] duration-100"
                  style={{ width: `${progressPercent}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  disabled={duration <= 0}
                  data-cursor="drag"
                  aria-label="Seek audio progress"
                  className="absolute inset-0 h-4 -translate-y-1.5 w-full cursor-pointer opacity-0 disabled:cursor-default"
                />
              </div>

              <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{duration > 0 ? formatTime(duration) : "--:--"}</span>
              </div>

              {errorMessage && (
                <p
                  role="status"
                  className="font-mono text-[11px] text-destructive"
                >
                  {errorMessage}
                </p>
              )}
            </div>
          </div>
        </GridBorder>
      </Container>
    </section>
  );
}
