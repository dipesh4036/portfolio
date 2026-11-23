"use client";

import { useState, useRef, KeyboardEvent } from "react";
import { stackCategories, stackItems, StackCategory } from "@/content/stack";
import { SectionHeading } from "./ui/SectionHeading";
import { Row } from "./ui/Row";
import { Note } from "./Note";
import { ReplayTarget } from "./ReplayTarget";

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<StackCategory>("All");
  const tabListRef = useRef<HTMLDivElement | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? stackItems
      : stackItems.filter((item) => item.category === selectedCategory);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % stackCategories.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + stackCategories.length) % stackCategories.length;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setSelectedCategory(stackCategories[nextIndex]);
      const tabs = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      tabs?.[nextIndex]?.focus();
    }
  };

  return (
    <section id="stack" aria-labelledby="stack-h">
      <Row
        left={
          <Note
            n="05"
            title="Pick a tab"
            text="Filter technologies by category."
            side="left"
            targetY="40px"
          />
        }
      >
        <SectionHeading id="stack-h">Tech Stack</SectionHeading>

        <ReplayTarget id="05" className="mt-6 space-y-6">
          {/* Tablist */}
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Technology categories"
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
          >
            {stackCategories.map((category, idx) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  id={`tab-${category}`}
                  aria-controls={`panel-${category}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedCategory(category)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`inline-flex min-h-10 items-center justify-center rounded-[var(--radius-chip)] px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? "bg-hd text-bg"
                      : "border border-line-strong text-hd hover:bg-hd hover:text-bg"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Tab Panel */}
          <div
            role="tabpanel"
            id={`panel-${selectedCategory}`}
            aria-labelledby={`tab-${selectedCategory}`}
            className="flex flex-wrap gap-2 pt-2"
          >
            {filteredItems.map((item) => (
              <span
                key={item.name}
                className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-chip)] border border-line-strong bg-box px-3.5 py-1.5 font-mono text-xs text-hd"
              >
                {item.name}
              </span>
            ))}
          </div>
        </ReplayTarget>
      </Row>
    </section>
  );
}
