import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { HatchedPattern } from "@/components/layout/hatched-pattern";
import { cn } from "@/lib/utils";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  id?: string;
  rightContent?: React.ReactNode;
}

export function SectionHeading({
  title,
  id,
  rightContent,
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "-mt-[var(--border-width)] w-full border-y-[length:var(--border-width)] border-dashed border-border",
        className
      )}
      {...props}
    >
      <HatchedPattern className="w-full">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex h-[56px] items-center justify-between gap-4 bg-background px-[var(--padding-desktop)]">
            <h2
              id={id}
              className="font-serif text-[26px] font-normal leading-[32px] text-foreground"
            >
              {title}
            </h2>
            {rightContent}
          </GridBorder>
        </Container>
      </HatchedPattern>
    </div>
  );
}
