"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function U({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  const replay = () => {
    if (!shouldReduceMotion) {
      setReplayKey((k) => k + 1);
    }
  };

  return (
    <span
      className="relative inline-block text-hd"
      onMouseEnter={replay}
      onFocus={replay}
    >
      {children}
      <svg
        key={replayKey}
        className="pointer-events-none absolute -bottom-[2px] left-0 h-[6px] w-full overflow-visible fill-none stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
        viewBox="0 0 100 6"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M 1 2.5 C 20 1 40 4.5 62 2.5 S 92 3 99 2"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 1 }}
          viewport={{ once: false, amount: 0.6 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 1.3,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 6,
                }
          }
        />
        <motion.path
          d="M 3 4.5 C 30 3 55 5 98 4"
          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 1 }}
          viewport={{ once: false, amount: 0.6 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 1.3,
                  delay: 0.2,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 6,
                }
          }
        />
      </svg>
    </span>
  );
}
