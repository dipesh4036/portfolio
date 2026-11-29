import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClassName?: string;
  borderedTop?: boolean;
  borderedBottom?: boolean;
}

export function Section({
  children,
  className,
  containerClassName,
  borderedTop = false,
  borderedBottom = true,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "w-full border-dashed border-border",
        borderedTop && "border-t-[length:var(--border-width)]",
        borderedBottom && "border-b-[length:var(--border-width)]",
        className
      )}
      {...props}
    >
      <Container className={cn("p-0 md:p-0", containerClassName)}>
        <GridBorder className="px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]">
          {children}
        </GridBorder>
      </Container>
    </section>
  );
}
