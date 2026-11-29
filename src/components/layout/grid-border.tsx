import * as React from "react";
import { cn } from "@/lib/utils";

type GridBorderEdges = "x" | "y" | "top" | "bottom" | "all";

interface GridBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  edges?: GridBorderEdges;
}

const edgeClasses: Record<GridBorderEdges, string> = {
  x: "border-x-[length:var(--border-width)]",
  y: "border-y-[length:var(--border-width)]",
  top: "border-t-[length:var(--border-width)]",
  bottom: "border-b-[length:var(--border-width)]",
  all: "border-[length:var(--border-width)]",
};

export function GridBorder({
  children,
  edges = "x",
  className,
  ...props
}: GridBorderProps) {
  return (
    <div
      className={cn(
        "border-dashed border-border",
        edgeClasses[edges],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
