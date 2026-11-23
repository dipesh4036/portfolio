export function Banner() {
  return (
    <div className="relative w-full overflow-hidden rounded-[var(--radius-chip)] border border-line">
      <svg
        viewBox="0 0 640 150"
        className="h-[120px] w-full sm:h-[150px]"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Pixel art waterfall and hills landscape illustration"
      >
        {/* Sky */}
        <rect width="640" height="70" fill="#9fc5c4" />

        {/* Sun / Moon disc in sky */}
        <rect x="520" y="16" width="36" height="36" fill="#fff" opacity="0.8" />

        {/* Far Hills */}
        <polygon points="0,70 120,40 240,70" fill="#5f8f8b" />
        <polygon points="180,70 320,32 460,70" fill="#5f8f8b" />
        <polygon points="400,70 540,44 640,70" fill="#5f8f8b" />

        {/* Mid Hills / Mountain plateau */}
        <rect x="0" y="70" width="640" height="25" fill="#447470" />
        <rect x="60" y="60" width="160" height="15" fill="#447470" />
        <rect x="360" y="55" width="180" height="20" fill="#447470" />

        {/* Waterfall drop in center */}
        <rect x="290" y="60" width="40" height="35" fill="#2f5d62" />
        <rect x="296" y="60" width="28" height="35" fill="#9fc5c4" />
        <rect x="302" y="60" width="16" height="35" fill="#fff" opacity="0.9" />

        {/* Water / Lake base */}
        <rect x="0" y="95" width="640" height="55" fill="#2f5d62" />
        {/* Lake ripples */}
        <rect x="40" y="110" width="80" height="3" fill="#5f8f8b" />
        <rect x="180" y="125" width="120" height="3" fill="#5f8f8b" />
        <rect x="380" y="115" width="100" height="3" fill="#5f8f8b" />
        <rect x="260" y="135" width="140" height="3" fill="#5f8f8b" />
        <rect x="520" y="120" width="60" height="3" fill="#5f8f8b" />

        {/* Forest trees (left & right banks) */}
        {/* Left trees */}
        <rect x="10" y="60" width="14" height="24" fill="#2d6a3e" />
        <rect x="28" y="54" width="16" height="30" fill="#245a35" />
        <rect x="48" y="62" width="14" height="22" fill="#2d6a3e" />
        <rect x="90" y="58" width="18" height="26" fill="#245a35" />

        {/* Right trees */}
        <rect x="560" y="56" width="16" height="28" fill="#2d6a3e" />
        <rect x="582" y="50" width="18" height="34" fill="#245a35" />
        <rect x="606" y="58" width="16" height="26" fill="#2d6a3e" />
      </svg>
    </div>
  );
}
