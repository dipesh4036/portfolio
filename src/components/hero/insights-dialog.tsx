"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ChartNoAxesCombined, X } from "lucide-react";
import type { InsightsPayload } from "@/app/api/insights/route";

export function InsightsDialog() {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<InsightsPayload | null>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) return;

    setLoading(true);
    fetch("/api/insights")
      .then((res) => res.json() as Promise<InsightsPayload>)
      .then((payload) => {
        setData(payload);
      })
      .catch(() => {
        setData({
          configured: false,
          views: null,
          visitors: null,
          popularPages: [],
          message: "Failed to load insights.",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger className="inline-flex items-center gap-1.5 font-sans text-[12px] font-normal text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
        <ChartNoAxesCombined className="size-3.5 shrink-0" aria-hidden="true" />
        <span>Insights</span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/80 backdrop-blur-[2px]" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 border border-border bg-background p-6 text-foreground focus:outline-none">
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

          <div className="mt-4">
            {loading ? (
              <div className="space-y-2 py-4 font-mono text-[12px] text-muted-foreground">
                Loading insights...
              </div>
            ) : data?.configured ? (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="border border-border p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Total Views
                    </div>
                    <div className="mt-1 font-serif text-[26px] leading-none">
                      {data.views !== null ? data.views.toLocaleString() : "—"}
                    </div>
                  </div>
                  <div className="border border-border p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Visitors
                    </div>
                    <div className="mt-1 font-serif text-[26px] leading-none">
                      {data.visitors !== null
                        ? data.visitors.toLocaleString()
                        : "—"}
                    </div>
                  </div>
                </div>

                {data.popularPages.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Popular Pages
                    </div>
                    <ul className="divide-y divide-dashed divide-border border border-border">
                      {data.popularPages.map((page) => (
                        <li
                          key={page.path}
                          className="flex items-center justify-between px-3 py-2 font-mono text-[12px]"
                        >
                          <span className="truncate">{page.path}</span>
                          <span className="text-muted-foreground">
                            {page.views.toLocaleString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-2">
                <p className="font-sans text-[13px] leading-relaxed text-muted-foreground">
                  {data?.message ??
                    "Analytics are not configured yet. Connect an analytics provider to view real-time metrics."}
                </p>
              </div>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
