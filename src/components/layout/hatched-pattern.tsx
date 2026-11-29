import * as React from "react";
import { cn } from "@/lib/utils";

interface HatchedPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function HatchedPattern({
  children,
  className,
  style,
  ...props
}: HatchedPatternProps) {
  return (
    <div
      aria-hidden={children ? undefined : true}
      className={cn("w-full", className)}
      style={{
        backgroundImage:
          "repeating-linear-gradient(var(--hatch-angle), var(--border) 0, var(--border) var(--border-width), transparent var(--border-width), transparent var(--hatch-spacing))",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
