"use client";

import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";

export function HeroBanner() {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
    }
  }, []);

  return (
    <section
      aria-label="Hero banner"
      className="w-full border-b-[length:var(--border-width)] border-dashed border-border"
    >
      <Container className="p-0 md:p-0">
        <GridBorder className="p-[8px]">
          <div className="h-[200px] w-full overflow-hidden rounded-[4px] border border-border bg-muted">
            <video
              ref={videoRef}
              src="/videos/ocean.mp4"
              poster="/videos/ocean-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              preload="metadata"
              aria-label="Aerial ocean waves crashing on rocks video banner"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </GridBorder>
      </Container>
    </section>
  );
}
