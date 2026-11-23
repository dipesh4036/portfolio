import { CSSProperties } from "react";

export function Vinyl({ isPlaying, className }: { isPlaying: boolean; className?: string }) {
  const spinStyle: CSSProperties = {
    animation: "spin 4s linear infinite",
    animationPlayState: isPlaying ? "running" : "paused",
  };

  return (
    <div className={`relative flex-none ${className}`}>
      {/* Vinyl Disc */}
      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        className="h-[72px] w-[72px] sm:h-[96px] sm:w-[96px] overflow-visible"
        role="img"
        aria-label="Vinyl record"
      >
        <g style={spinStyle} className="origin-center">
          {/* Outer Record */}
          <circle cx="48" cy="48" r="46" fill="#181818" stroke="#333" strokeWidth="1" />

          {/* Grooves */}
          <circle cx="48" cy="48" r="40" fill="none" stroke="#252525" strokeWidth="0.8" />
          <circle cx="48" cy="48" r="34" fill="none" stroke="#222" strokeWidth="0.8" />
          <circle cx="48" cy="48" r="28" fill="none" stroke="#252525" strokeWidth="0.8" />

          {/* Center Label */}
          <circle cx="48" cy="48" r="16" fill="var(--acc)" opacity="0.9" />
          <circle cx="48" cy="48" r="4" fill="#0e0e0e" />
        </g>

        {/* Tonearm */}
        <g className="transition-transform duration-500 origin-[88px_12px]" style={{ transform: isPlaying ? "rotate(18deg)" : "rotate(0deg)" }}>
          <circle cx="88" cy="12" r="5" fill="#666" />
          <path d="M 88 12 L 66 42 L 58 48" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" />
          <rect x="54" y="46" width="6" height="8" rx="1" fill="#fff" transform="rotate(-30 57 50)" />
        </g>
      </svg>
    </div>
  );
}
