import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";

export function ScrolledTooFar() {
  return (
    <section
      aria-labelledby="scrolled-too-far-heading"
      className="w-full border-b-[length:var(--border-width)] border-dashed border-border"
    >
      <Container className="p-0 md:p-0">
        <GridBorder className="flex flex-col items-start justify-between gap-4 px-[24px] py-[40px] sm:flex-row sm:items-center">
          <div className="flex flex-col gap-[12px]">
            <h2
              id="scrolled-too-far-heading"
              className="font-serif text-[26px] font-normal leading-[32px] text-foreground"
            >
              Scrolled Too Far?
            </h2>
            <p className="font-sans text-[14px] text-muted-foreground">
              If you&apos;ve read this far, you might be interested in what I do.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[6px] border border-border bg-foreground px-4 font-sans text-[13px] font-medium text-background transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </GridBorder>
      </Container>
    </section>
  );
}
