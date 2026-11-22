"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function triggerNoteReplay(n: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("replay-note", { detail: { n } }));
  }
}

// Fixed 104x44 arrow path:
// Starts at (8, 14), loops, and points right with tip at (104, 22)
const arrowPath =
  "M 8 14 C 28 6, 44 4, 52 14 C 57 24, 47 34, 38 26 C 30 18, 42 8, 64 16 C 78 21, 92 22, 104 22 M 94 15 L 104 22 L 94 29";

export function Note({
  n,
  title,
  text,
  side = "left",
  position = "center",
}: {
  n: string;
  title: string;
  text: string;
  side?: "left" | "right";
  position?: "center" | "top";
}) {
  const left = side === "left";
  const shouldReduceMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const handleReplay = (e: Event) => {
      const custom = e as CustomEvent<{ n?: string }>;
      if (!custom.detail?.n || custom.detail.n === n) {
        setReplayKey((k) => k + 1);
      }
    };
    window.addEventListener("replay-note", handleReplay);
    return () => window.removeEventListener("replay-note", handleReplay);
  }, [n]);

  return (
    <aside
      className={cn(
        "absolute hidden xl:block w-max select-none font-hand text-acc z-20",
        left ? "right-full mr-2 text-right" : "left-full ml-2 text-left",
        position === "center" ? "top-1/2 -translate-y-1/2" : "top-6"
      )}
      aria-hidden="true"
      onMouseEnter={() => !shouldReduceMotion && setReplayKey((k) => k + 1)}
      onFocus={() => !shouldReduceMotion && setReplayKey((k) => k + 1)}
    >
      {/* 1. Text: block with max-w-[220px], wrapping allowed, text-balance, offset away from column */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        whileInView={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.7, ease: "easeOut" }}
        className="max-w-[220px] text-balance"
        style={
          left
            ? { marginRight: "calc(var(--hatch-w) + 16px)" }
            : { marginLeft: "calc(var(--hatch-w) + 16px)" }
        }
      >
        <b className="block text-[27px] leading-none">
          {n} / {title}
        </b>
        <span className="block text-xl leading-tight">{text}</span>
      </motion.div>

      {/* 2. Arrow: directly below text, aligned to the inner edge of container */}
      <div className={cn("mt-1 flex", left ? "justify-end" : "justify-start")}>
        <svg
          key={replayKey}
          className={cn("w-[104px] h-[44px]", !left && "scale-x-[-1]")}
          viewBox="0 0 104 44"
          fill="none"
        >
          {/* 6px background halo stroke underneath */}
          <path
            d={arrowPath}
            stroke="var(--bg)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 2px animated accent stroke on top */}
          <motion.path
            d={arrowPath}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    duration: 0.9,
                    ease: "easeOut",
                  }
            }
          />
        </svg>
      </div>
    </aside>
  );
}
