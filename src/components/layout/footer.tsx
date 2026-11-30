"use client";

import * as React from "react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";

const subscribeNoop = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const year = React.useSyncExternalStore(
    subscribeNoop,
    getClientYear,
    getServerYear
  );

  return (
    <footer className="-mt-[var(--border-width)] w-full border-t-[length:var(--border-width)] border-dashed border-border">
      <Container className="p-0 md:p-0">
        <GridBorder className="flex flex-col items-center justify-between gap-2 px-[24px] py-[24px] font-sans text-[12px] text-muted-foreground sm:flex-row">
          <span>&copy; {year} Dipesh Sojitra</span>
          <span>Built with curiosity &amp; code.</span>
        </GridBorder>
      </Container>
    </footer>
  );
}
