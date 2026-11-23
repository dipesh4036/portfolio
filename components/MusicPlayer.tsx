"use client";

import { useEffect, useRef, useState } from "react";
import { tracks } from "@/content/tracks";
import { Vinyl } from "./Vinyl";
import { Row } from "./ui/Row";
import { Note } from "./Note";
import { SectionLabel } from "./ui/SectionLabel";
import { ReplayTarget } from "./ReplayTarget";

function formatTime(seconds: number) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function MusicPlayer() {
  // If tracks is empty, hide the whole section cleanly
  if (!tracks || tracks.length === 0) {
    return null;
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = tracks[currentIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => {
      if (currentIndex < tracks.length - 1) {
        setCurrentIndex((i) => i + 1);
      } else {
        setIsPlaying(false);
        setCurrentTime(0);
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.pause();
    };
  }, [currentIndex]);

  // Update MediaSession
  useEffect(() => {
    if ("mediaSession" in navigator && currentTrack) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentTrack.title,
        artist: currentTrack.artist,
      });
    }
  }, [currentTrack]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const prevTrack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setIsPlaying(false);
    }
  };

  const nextTrack = () => {
    if (currentIndex < tracks.length - 1) {
      setCurrentIndex((i) => i + 1);
      setIsPlaying(false);
    }
  };

  return (
    <section id="now-playing" aria-labelledby="now-playing-h">
      <Row
        left={
          <Note
            n="04"
            title="Now spinning"
            text="Personal audio player with vinyl animation."
            side="left"
            targetY="50%"
          />
        }
      >
        <SectionLabel id="now-playing-h">Now Playing</SectionLabel>

        <ReplayTarget id="04" className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <audio ref={audioRef} src={currentTrack.src} preload="none" />

          {/* Vinyl */}
          <Vinyl isPlaying={isPlaying} />

          {/* Track Info & Controls */}
          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-lg leading-tight text-hd truncate">
              {currentTrack.title}
            </h3>
            <p className="font-mono text-xs text-dim truncate">
              {currentTrack.artist}
            </p>

            {/* Seek bar */}
            <div className="mt-3">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek track"
                aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
                className="w-full accent-[var(--acc)] h-1 cursor-pointer bg-line rounded-[var(--radius-chip)]"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-dim">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-2 flex items-center gap-3">
              {tracks.length > 1 && (
                <button
                  type="button"
                  onClick={prevTrack}
                  disabled={currentIndex === 0}
                  aria-label="Previous track"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-hd hover:bg-hd hover:text-bg disabled:opacity-30"
                >
                  ⏮
                </button>
              )}

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="grid h-12 w-12 place-items-center rounded-full bg-hd text-bg hover:opacity-90 font-mono text-sm"
              >
                {isPlaying ? "❚❚" : "▶"}
              </button>

              {tracks.length > 1 && (
                <button
                  type="button"
                  onClick={nextTrack}
                  disabled={currentIndex === tracks.length - 1}
                  aria-label="Next track"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-hd hover:bg-hd hover:text-bg disabled:opacity-30"
                >
                  ⏭
                </button>
              )}
            </div>
          </div>
        </ReplayTarget>
      </Row>
    </section>
  );
}
