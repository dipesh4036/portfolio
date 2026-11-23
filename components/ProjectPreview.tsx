export function ProjectPreview({ type }: { type: string }) {
  if (type === "swing") {
    return (
      <svg
        viewBox="0 0 320 200"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Swing project dashboard preview illustration"
      >
        <rect width="320" height="200" fill="#181818" />
        {/* Header bar */}
        <rect x="16" y="16" width="288" height="20" rx="4" fill="#252525" />
        <rect x="24" y="22" width="40" height="8" rx="2" fill="#ff6b6b" />
        <rect x="72" y="24" width="60" height="4" rx="2" fill="#555" />

        {/* Dashboard tiles */}
        <rect x="16" y="44" width="90" height="60" rx="6" fill="#222" />
        <rect x="26" y="54" width="40" height="6" rx="2" fill="#8a8a8a" />
        <rect x="26" y="68" width="56" height="14" rx="3" fill="#9bc4a4" />

        <rect x="114" y="44" width="90" height="60" rx="6" fill="#222" />
        <rect x="124" y="54" width="40" height="6" rx="2" fill="#8a8a8a" />
        <rect x="124" y="68" width="56" height="14" rx="3" fill="#6f9cf2" />

        <rect x="212" y="44" width="92" height="60" rx="6" fill="#222" />
        <rect x="222" y="54" width="40" height="6" rx="2" fill="#8a8a8a" />
        <rect x="222" y="68" width="56" height="14" rx="3" fill="#ff6b6b" />

        {/* Chart representation */}
        <rect x="16" y="112" width="288" height="72" rx="6" fill="#202020" />
        <polyline
          points="26,160 60,140 100,150 140,130 180,135 220,125 260,140 294,120"
          fill="none"
          stroke="#9bc4a4"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "breakout") {
    return (
      <svg
        viewBox="0 0 320 200"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Breakout stock screener candlestick preview"
      >
        <rect width="320" height="200" fill="#181818" />
        {/* Candlestick bars */}
        <line x1="40" y1="50" x2="40" y2="150" stroke="#006d32" strokeWidth="1.5" />
        <rect x="34" y="70" width="12" height="50" fill="#26a641" />

        <line x1="80" y1="60" x2="80" y2="160" stroke="#d62828" strokeWidth="1.5" />
        <rect x="74" y="80" width="12" height="60" fill="#d62828" />

        <line x1="120" y1="40" x2="120" y2="140" stroke="#006d32" strokeWidth="1.5" />
        <rect x="114" y="55" width="12" height="55" fill="#26a641" />

        <line x1="160" y1="70" x2="160" y2="170" stroke="#006d32" strokeWidth="1.5" />
        <rect x="154" y="90" width="12" height="60" fill="#26a641" />

        <line x1="200" y1="30" x2="200" y2="130" stroke="#006d32" strokeWidth="1.5" />
        <rect x="194" y="45" width="12" height="50" fill="#26a641" />

        <line x1="240" y1="40" x2="240" y2="150" stroke="#d62828" strokeWidth="1.5" />
        <rect x="234" y="65" width="12" height="65" fill="#d62828" />

        <line x1="280" y1="20" x2="280" y2="110" stroke="#006d32" strokeWidth="1.5" />
        <rect x="274" y="30" width="12" height="55" fill="#39d353" />

        {/* Breakout Trendline */}
        <line x1="20" y1="130" x2="300" y2="40" stroke="#ff6b6b" strokeWidth="2" strokeDasharray="4 4" />
      </svg>
    );
  }

  // Generic / editorial preview
  return (
    <svg
      viewBox="0 0 320 200"
      className="w-full h-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Application preview illustration"
    >
      <rect width="320" height="200" fill="#181818" />
      <rect x="24" y="24" width="272" height="152" rx="6" fill="#222" stroke="#333" strokeWidth="1" />
      <rect x="40" y="40" width="100" height="12" rx="2" fill="#5f8f8b" />
      <rect x="40" y="64" width="240" height="8" rx="2" fill="#444" />
      <rect x="40" y="80" width="180" height="8" rx="2" fill="#444" />
      <rect x="40" y="104" width="60" height="20" rx="4" fill="#9bc4a4" />
      <rect x="110" y="104" width="60" height="20" rx="4" fill="#6f9cf2" />
    </svg>
  );
}
