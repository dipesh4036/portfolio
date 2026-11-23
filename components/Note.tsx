"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { useNoteReplay, NoteId } from "./NoteReplayContext";

// Fixed 104x44 arrow path:
// Starts at (8, 14), loops, and points right with tip at (104, 22)
const arrowPath =
  "M 8 14 C 28 6, 44 4, 52 14 C 57 24, 47 34, 38 26 C 30 18, 42 8, 64 16 C 78 21, 92 22, 104 22 M 94 15 L 104 22 L 94 29";

export function Note({
  n,
  title,
  text,
  side = "left",
  targetY = "50%",
  textPlacement = "above",
  reach = 16,
}: {
  n: NoteId | string;
  title: string;
  text: string;
  side?: "left" | "right";
  targetY?: string | number;
  textPlacement?: "above" | "below";
  reach?: number;
}) {
  const left = side === "left";
  const shouldReduceMotion = useReducedMotion();
  const { replayKey, triggerReplay } = useNoteReplay(n);

  const formattedTargetY = typeof targetY === "number" ? `${targetY}px` : targetY;

  return (
    <div
      className={cn(
        "absolute hidden xl:block z-20 select-none font-hand text-acc",
        left ? "text-right" : "text-left"
      )}
      style={{
        top: formattedTargetY,
        transform: "translateY(-22px)",
        ...(left
          ? { right: `calc(100% - ${reach}px)` }
          : { left: `calc(100% - ${reach}px)` }),
      }}
      aria-hidden="true"
      onMouseEnter={triggerReplay}
    >
      {/* Arrow container: fixed 104x44 CSS px */}
      <div className={cn("relative w-[104px] h-[44px]", !left && "scale-x-[-1]")}>
        <svg
          key={replayKey}
          className="w-[104px] h-[44px]"
          viewBox="0 0 104 44"
          fill="none"
        >
          {/* Halo stroke: animated together with accent stroke */}
          <motion.path
            d={arrowPath}
            stroke="var(--bg)"
            strokeWidth="6"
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
          {/* Accent stroke */}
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

        {/* Text container: positioned above or below arrow */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          whileInView={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.7, ease: "easeOut" }}
          className={cn(
            "absolute w-max max-w-[220px] text-balance",
            textPlacement === "above" ? "bottom-full mb-1" : "top-full mt-1",
            left ? "right-0" : "left-0",
            !left && "scale-x-[-1]"
          )}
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
      </div>
    </div>
  );
}
