"use client";

import { useEffect, useState } from "react";
import { Heading } from "@/lib/blog";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "0% 0% -65% 0%" }
    );

    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <>
      {/* Mobile Collapsible TOC */}
      <details className="xl:hidden my-6 rounded-[var(--radius-card)] border border-line bg-box p-4">
        <summary className="cursor-pointer font-mono text-xs font-semibold text-hd">
          On this page
        </summary>
        <ul className="mt-3 space-y-2 font-mono text-xs text-dim">
          {headings.map((h) => (
            <li
              key={h.id}
              style={{ paddingLeft: `${(h.level - 2) * 12}px` }}
            >
              <a
                href={`#${h.id}`}
                className={`block transition-colors hover:text-hd ${
                  activeId === h.id ? "text-acc font-medium" : ""
                }`}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </details>

      {/* Desktop Sticky TOC in right gutter */}
      <div className="hidden xl:block absolute left-full ml-8 top-0 w-[180px]">
        <div className="sticky top-12 font-mono text-xs">
          <p className="mb-3 text-[11px] uppercase tracking-[.08em] text-dim">
            On this page
          </p>
          <ul className="space-y-2 border-l border-line pl-3">
            {headings.map((h) => (
              <li
                key={h.id}
                style={{ paddingLeft: `${(h.level - 2) * 8}px` }}
              >
                <a
                  href={`#${h.id}`}
                  className={`block transition-colors hover:text-hd ${
                    activeId === h.id ? "text-acc font-semibold" : "text-dim"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
