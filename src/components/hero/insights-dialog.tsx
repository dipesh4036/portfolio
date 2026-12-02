"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ChartNoAxesCombined, X } from "lucide-react";
import type { InsightsPayload, InsightsRange } from "@/app/api/insights/route";
import { cn } from "@/lib/utils";

const RANGE_OPTIONS: readonly { value: InsightsRange; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "7d", label: "Last 7 Days" },
  { value: "30d", label: "Last 30 Days" },
];

export function InsightsDialog() {
  const [open, setOpen] = React.useState(false);
  const [range, setRange] = React.useState<InsightsRange>("30d");
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<InsightsPayload | null>(null);

  const loadInsights = React.useCallback((selectedRange: InsightsRange) => {
    setLoading(true);
    fetch(`/api/insights?range=${selectedRange}`)
      .then((res) => res.json() as Promise<InsightsPayload>)
      .then((payload) => {
        setData(payload);
      })
      .catch(() => {
        setData({
          configured: false,
          range: selectedRange,
          visitors: null,
          views: null,
          visits: null,
          countries: [],
          popularPages: [],
          error: "Failed to load site insights.",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      loadInsights(range);
    }
  };

  const handleRangeChange = (nextRange: InsightsRange) => {
    setRange(nextRange);
    loadInsights(nextRange);
  };

  const isEmptyMetrics =
    data?.configured &&
    (data.visitors ?? 0) === 0 &&
    (data.views ?? 0) === 0 &&
    (data.visits ?? 0) === 0;

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger className="inline-flex items-center gap-1.5 font-sans text-[12px] font-normal text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
        <ChartNoAxesCombined className="size-3.5 shrink-0" aria-hidden="true" />
        <span>Insights</span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/80 backdrop-blur-[2px]" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[85vh] w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-border bg-background p-6 text-foreground focus:outline-none">
          <div className="flex items-center justify-between gap-4 border-b border-dashed border-border pb-3">
            <Dialog.Title className="font-serif text-[22px] font-normal leading-tight">
              Site Insights
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close insights dialog"
              className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div
            role="tablist"
            aria-label="Select insights time range"
            className="mt-4 grid grid-cols-3 gap-1 rounded-[6px] border border-border bg-muted/40 p-1"
          >
            {RANGE_OPTIONS.map((option) => {
              const active = range === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleRangeChange(option.value)}
                  className={cn(
                    "rounded-[4px] px-2 py-1 font-sans text-[11px] font-medium transition-colors",
                    active
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            {loading ? (
              <div className="space-y-2 py-6 text-center font-mono text-[12px] text-muted-foreground">
                Loading analytics...
              </div>
            ) : !data?.configured ? (
              <div
                role="status"
                className="rounded-[6px] border border-dashed border-border p-4 font-sans text-[13px] leading-relaxed text-muted-foreground"
              >
                {data?.error ?? "Analytics data is currently unavailable."}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="border border-border p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Visitors
                    </div>
                    <div className="mt-1 font-serif text-[24px] leading-none">
                      {data.visitors !== null
                        ? data.visitors.toLocaleString()
                        : "—"}
                    </div>
                  </div>
                  <div className="border border-border p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Page Views
                    </div>
                    <div className="mt-1 font-serif text-[24px] leading-none">
                      {data.views !== null ? data.views.toLocaleString() : "—"}
                    </div>
                  </div>
                  <div className="border border-border p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Visits
                    </div>
                    <div className="mt-1 font-serif text-[24px] leading-none">
                      {data.visits !== null
                        ? data.visits.toLocaleString()
                        : "—"}
                    </div>
                  </div>
                </div>

                {isEmptyMetrics && (
                  <p className="font-mono text-[11px] text-muted-foreground">
                    No traffic recorded for this period yet.
                  </p>
                )}

                {data.countries.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Countries
                    </div>
                    <ul className="divide-y divide-dashed divide-border border border-border">
                      {data.countries.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-center justify-between px-3 py-2 font-mono text-[12px]"
                        >
                          <span className="truncate">{item.label}</span>
                          <span className="text-muted-foreground">
                            {item.count.toLocaleString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.popularPages.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Popular Pages
                    </div>
                    <ul className="divide-y divide-dashed divide-border border border-border">
                      {data.popularPages.map((page) => (
                        <li
                          key={page.label}
                          className="flex items-center justify-between px-3 py-2 font-mono text-[12px]"
                        >
                          <span className="truncate">{page.label}</span>
                          <span className="text-muted-foreground">
                            {page.count.toLocaleString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
