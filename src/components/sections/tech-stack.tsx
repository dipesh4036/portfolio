"use client";

import * as React from "react";
import {
  Cloud,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";
import { TechBadge } from "@/components/sections/tech-badge";
import {
  TECH_CATEGORIES,
  TECH_ITEMS,
  type TechCategory,
} from "@/data/tech-stack";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<
  TechCategory,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  All: Layers,
  Languages: Code2,
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  "AI / ML": Sparkles,
  DevOps: Cloud,
};

export function TechStack() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<TechCategory>("All");

  const filteredItems = React.useMemo(() => {
    if (selectedCategory === "All") {
      return TECH_ITEMS;
    }
    return TECH_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section aria-labelledby="tech-stack-heading" className="w-full">
      <SectionHeading
        id="tech-stack-heading"
        title="Tech Stack"
        rightContent={
          <span className="font-mono text-[11px] text-muted-foreground">
            ( select tab to filter )
          </span>
        }
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex flex-col gap-5 p-[var(--padding-desktop)]">
            <div
              role="tablist"
              aria-label="Filter technologies by category"
              className="flex w-full items-center gap-1 overflow-x-auto rounded-[6px] border border-border bg-muted/40 p-[4px]"
            >
              {TECH_CATEGORIES.map((category) => {
                const Icon = CATEGORY_ICONS[category];
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 font-sans text-[12px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring motion-reduce:transition-none",
                      isActive
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="size-3.5 shrink-0" aria-hidden={true} />
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={selectedCategory}
              role="tabpanel"
              aria-label={`${selectedCategory} technologies`}
              className="flex flex-wrap gap-[10px] transition-opacity duration-200 motion-reduce:transition-none"
            >
              {filteredItems.map((item) => (
                <TechBadge key={item.name} item={item} />
              ))}
            </div>
          </GridBorder>
        </Container>
      </div>
    </section>
  );
}
