"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Mascot() {
  const shouldReduceMotion = useReducedMotion();
  const [hopKey, setHopKey] = useState(0);

  // 8x8 pixel cat representation:
  // Cat silhouette in pixel squares (each pixel is 7x7 in 56x56 box)
  return (
    <motion.div
      key={hopKey}
      className="hidden lg:block select-none cursor-pointer"
      aria-hidden="true"
      onMouseEnter={() => !shouldReduceMotion && setHopKey((k) => k + 1)}
      initial={{ y: 0 }}
      animate={
        hopKey > 0 && !shouldReduceMotion
          ? { y: [0, -10, 0] }
          : { y: 0 }
      }
      transition={{ duration: 0.35, ease: "easeInOut" }}
      title="Meow!"
    >
      <svg
        width="56"
        height="56"
        viewBox="0 0 56 56"
        shapeRendering="crispEdges"
        className="text-hd"
      >
        {/* Cat ears */}
        <rect x="7" y="7" width="7" height="14" fill="currentColor" />
        <rect x="35" y="7" width="7" height="14" fill="currentColor" />

        {/* Cat head */}
        <rect x="7" y="14" width="35" height="21" fill="currentColor" />
        {/* Eyes (inverted background color) */}
        <rect x="14" y="21" width="7" height="7" fill="var(--bg)" />
        <rect x="28" y="21" width="7" height="7" fill="var(--bg)" />

        {/* Body */}
        <rect x="14" y="28" width="28" height="21" fill="currentColor" />

        {/* Paws */}
        <rect x="14" y="49" width="7" height="7" fill="currentColor" />
        <rect x="28" y="49" width="7" height="7" fill="currentColor" />

        {/* Tail */}
        <rect x="42" y="35" width="7" height="7" fill="currentColor" />
        <rect x="49" y="28" width="7" height="14" fill="currentColor" />
      </svg>
    </motion.div>
  );
}
