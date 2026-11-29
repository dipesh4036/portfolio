"use client";

import * as React from "react";
import { Mascot } from "page-mascot";
import { cn } from "@/lib/utils";

interface InteractiveMascotProps {
  className?: string;
}

export function InteractiveMascot({ className }: InteractiveMascotProps) {
  return (
    <div
      className={cn(
        "flex size-[112px] items-center justify-center overflow-hidden rounded-full border border-border bg-background",
        className
      )}
    >
      <Mascot
        directions="/mascots/cap-directions.webp"
        reactions="/mascots/cap-reactions.webp"
        size={110}
        label="Interactive portfolio mascot"
      />
    </div>
  );
}
