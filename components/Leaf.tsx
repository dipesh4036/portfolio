"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Leaf({ className }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();
  const [hoverKey, setHoverKey] = useState(0);

  return (
    <motion.svg
      key={hoverKey}
      className={className}
      viewBox="0 0 220 240"
      role="img"
      aria-label="Abstract leaf illustration"
      onMouseEnter={() => !shouldReduceMotion && setHoverKey((k) => k + 1)}
      initial={{ y: 0 }}
      whileInView={shouldReduceMotion ? { y: 0 } : { y: [0, 5, 0] }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 3.5, ease: "easeInOut", repeat: 0 }
      }
    >
      <defs>
        <linearGradient id="leaf-g" gradientUnits="userSpaceOnUse" x1="30" y1="40" x2="150" y2="210">
          <stop offset="0" stopColor="#9bc4a4" />
          <stop offset="1" stopColor="#6f9cf2" />
        </linearGradient>
      </defs>
      <path
        fill="url(#leaf-g)"
        d="M12 36 C8 66 38 84 82 76 C112 70 136 54 176 48 C196 45 212 50 218 58 C196 52 170 62 150 80 C130 96 120 92 108 84 C70 100 20 86 12 36Z"
      />
      <path
        fill="url(#leaf-g)"
        d="M118 92 C100 120 92 150 106 178 C114 194 128 204 142 206 C160 190 164 160 150 128 C142 108 128 96 118 92Z"
      />
    </motion.svg>
  );
}
