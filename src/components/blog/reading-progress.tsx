"use client";

import * as React from "react";

export function ReadingProgress() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(
        100,
        Math.max(0, (window.scrollY / docHeight) * 100)
      );
      setProgress(ratio);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-[var(--navbar-height)] right-0 left-0 z-40 h-[2px] bg-transparent"
    >
      <div
        className="h-full bg-foreground transition-[width] duration-75 motion-reduce:transition-none"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
