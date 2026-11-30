import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { cn } from "@/lib/utils";

interface SectionSpacerProps {
  size?: "default" | "sm";
  className?: string;
}

export function SectionSpacer({
  size = "default",
  className,
}: SectionSpacerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "-mt-[var(--border-width)] w-full border-y-[length:var(--border-width)] border-dashed border-border",
        className
      )}
    >
      <Container className="p-0 md:p-0">
        <GridBorder
          className={
            size === "sm"
              ? "h-[16px]"
              : "h-[var(--section-gap-mobile)] md:h-[var(--section-gap-desktop)]"
          }
        />
      </Container>
    </div>
  );
}
