import * as React from "react";
import { cn } from "@/lib/utils";

interface TypographyBadgeProps {
  className?: string;
}

export function TypographyBadge({ className }: TypographyBadgeProps) {
  return (
    <div
      aria-label="build. break. repeat."
      className={cn(
        "flex size-[112px] select-none items-center justify-center rounded-full border border-border bg-[#DAFA55] text-center font-sans text-[18px] font-medium leading-[20px] tracking-[-1px] text-[#111111]",
        className
      )}
    >
      <span>
        build.
        <br />
        break.
        <br />
        repeat.
      </span>
    </div>
  );
}
