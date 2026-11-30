import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";

export function QuoteSection() {
  return (
    <section
      aria-label="Quote"
      className="w-full border-b-[length:var(--border-width)] border-dashed border-border"
    >
      <Container className="p-0 md:p-0">
        <GridBorder className="flex items-center justify-center px-[24px] py-[40px] text-center">
          <blockquote className="font-serif text-[26px] font-normal leading-snug text-foreground">
            &ldquo;Stay curious. Keep building.&rdquo;
          </blockquote>
        </GridBorder>
      </Container>
    </section>
  );
}
