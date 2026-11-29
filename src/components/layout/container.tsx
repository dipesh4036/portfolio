import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--container-width)] px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
