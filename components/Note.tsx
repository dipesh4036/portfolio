"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function triggerNoteReplay(n: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("replay-note", { detail: { n } }));
  }
}

// Left arrow: points right toward content (arrow tip at right: x=100, y=24)
const leftArrowPath =
  "M 4 14 C 24 6, 42 4, 50 14 C 55 24, 45 34, 36 26 C 28 18, 40 8, 62 16 C 76 22, 88 24, 100 24 M 90 17 L 100 24 L 90 31";

// Right arrow: points left toward content (arrow tip at left: x=0, y=24)
const rightArrowPath =
  "M 96 14 C 76 6, 58 4, 50 14 C 45 24, 55 34, 64 26 C 72 18, 60 8, 38 16 C 24 22, 12 24, 0 24 M 10 17 L 0 24 L 10 31";

export function Note({
  n,
  title,
  text,
  side = "left",
}: {
  n: string;
  title: string;
  text: string;
  side?: "left" | "right";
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

  const arrowPath = left ? leftArrowPath : rightArrowPath;

  return (
    <div
      className={cn(
        "relative hidden w-full select-none font-hand text-acc lg:block",
        left ? "text-right" : "text-left"
      )}
      aria-hidden="true"
      onMouseEnter={() => !shouldReduceMotion && setReplayKey((k) => k + 1)}
      onFocus={() => !shouldReduceMotion && setReplayKey((k) => k + 1)}
    >
      {/* Note text stays strictly outside the hatch */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        whileInView={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.7, ease: "easeOut" }}
        style={
          left
            ? { marginRight: "calc(var(--hatch-w) - 24px + 16px)" }
            : { marginLeft: "calc(var(--hatch-w) - 24px + 16px)" }
        }
      >
        <b className="block text-[27px] leading-none">
          {n} / {title}
        </b>
        <span className="block text-xl leading-tight whitespace-nowrap">{text}</span>
      </motion.div>

      {/* Arrow crosses the hatch to reach the content column */}
      <div
        className={cn("relative flex", left ? "justify-end" : "justify-start")}
        style={{
          width: "calc(100% + 40px)",
          ...(left ? { marginRight: "-40px" } : { marginLeft: "-40px" }),
        }}
      >
        <svg
          key={replayKey}
          className="overflow-visible"
          style={{
            width: "calc(var(--hatch-w) + 40px)",
            height: "44px",
          }}
          viewBox="0 0 100 44"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* 6px background halo stroke underneath */}
          <path
            d={arrowPath}
            stroke="var(--bg)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* Animated accent stroke on top */}
          <motion.path
            d={arrowPath}
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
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
        </svg>
      </div>
    </div>
  );
}
