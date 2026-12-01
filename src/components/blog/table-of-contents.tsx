import * as React from "react";
import type { TocItem } from "@/lib/blog";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  items: readonly TocItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-[6px] border border-dashed border-border bg-muted/20 p-4"
    >
      <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        On this page
      </p>
      <ul className="flex flex-col gap-1.5 font-sans text-[13px]">
        {items.map((item) => (
          <li key={item.id} className={cn(item.level === 3 && "pl-3")}>
            <a
              href={`#${item.id}`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
