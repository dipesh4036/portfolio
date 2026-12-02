"use client";

import * as React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  InsightsDailyPoint,
  InsightsMetricItem,
  InsightsPayload,
  InsightsRange,
} from "@/app/api/insights/route";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import { SectionHeading } from "@/components/layout/section-heading";
import { cn } from "@/lib/utils";

const RANGE_OPTIONS: readonly { value: InsightsRange; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
];

function formatShortDate(isoDate: string): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function buildFallbackError(range: InsightsRange): InsightsPayload {
  return {
    configured: false,
    range,
    visitors: null,
    views: null,
    visits: null,
    daily: [],
    countries: [],
    states: [],
    popularPages: [],
    error: "Failed to load site insights.",
  };
}

function MetricBarList({
  title,
  items,
  emptyNote,
}: {
  title: string;
  items: InsightsMetricItem[];
  emptyNote?: string;
}) {
  const maxCount = items.reduce((max, item) => Math.max(max, item.count), 1);

  return (
    <div className="flex flex-col gap-2">
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {title}
      </div>
      {items.length === 0 ? (
        <p className="border border-dashed border-border px-3 py-2.5 font-mono text-[11px] text-muted-foreground">
          {emptyNote ?? "No data recorded for this period yet."}
        </p>
      ) : (
        <ul className="divide-y divide-dashed divide-border border border-border">
          {items.map((item) => {
            const widthPct = Math.max(4, Math.round((item.count / maxCount) * 100));
            return (
              <li
                key={item.label}
                className="relative flex items-center justify-between gap-3 overflow-hidden px-3 py-2 font-mono text-[12px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 bg-muted/50"
                  style={{ width: `${widthPct}%` }}
                />
                <span className="relative z-10 truncate">{item.label}</span>
                <span className="relative z-10 shrink-0 text-muted-foreground">
                  {item.count.toLocaleString()}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    dataKey?: string;
  }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const views = payload.find((entry) => entry.dataKey === "views")?.value ?? 0;
  const visitors =
    payload.find((entry) => entry.dataKey === "visitors")?.value ?? 0;

  return (
    <div className="border border-border bg-background px-2.5 py-1.5 font-mono text-[11px] text-foreground">
      <div className="text-muted-foreground">
        {label ? formatShortDate(label) : ""}
      </div>
      <div className="mt-1 flex items-center justify-between gap-4">
        <span>Views</span>
        <span>{Number(views).toLocaleString()}</span>
      </div>
      <div className="flex items-center justify-between gap-4 text-muted-foreground">
        <span>Visitors</span>
        <span>{Number(visitors).toLocaleString()}</span>
      </div>
    </div>
  );
}

function TrafficChart({ daily }: { daily: InsightsDailyPoint[] }) {
  const showDots = daily.length <= 7;

  return (
    <div className="flex flex-col gap-2.5 border border-border p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Traffic Over Time
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[2px] w-3 bg-foreground" aria-hidden="true" />
            Views
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-[2px] w-3 border-t border-dashed border-muted-foreground"
              aria-hidden="true"
            />
            Visitors
          </span>
        </div>
      </div>

      {daily.length === 0 ? (
        <div className="flex h-[180px] items-center justify-center border border-dashed border-border font-mono text-[11px] text-muted-foreground">
          No chart data available for this period.
        </div>
      ) : (
        <div
          className="h-[180px] w-full"
          aria-label="Daily page views and visitors line chart"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={daily}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tickFormatter={formatShortDate}
                tick={{
                  fill: "var(--muted-foreground)",
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                }}
                axisLine={{ stroke: "var(--border)", strokeDasharray: "3 3" }}
                tickLine={false}
                minTickGap={24}
              />
              <YAxis
                allowDecimals={false}
                tick={{
                  fill: "var(--muted-foreground)",
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ stroke: "var(--border)", strokeDasharray: "3 3" }}
              />
              <Line
                type="monotone"
                dataKey="views"
                name="Views"
                stroke="var(--foreground)"
                strokeWidth={1.75}
                dot={
                  showDots
                    ? { r: 3, fill: "var(--foreground)", strokeWidth: 0 }
                    : false
                }
                activeDot={{ r: 4, fill: "var(--foreground)", strokeWidth: 0 }}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="visitors"
                name="Visitors"
                stroke="var(--muted-foreground)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={
                  showDots
                    ? { r: 2.5, fill: "var(--muted-foreground)", strokeWidth: 0 }
                    : false
                }
                activeDot={{
                  r: 3.5,
                  fill: "var(--muted-foreground)",
                  strokeWidth: 0,
                }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export function SiteInsights() {
  const [range, setRange] = React.useState<InsightsRange>("30d");
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState<InsightsPayload | null>(null);

  React.useEffect(() => {
    let cancelled = false;

    fetch("/api/insights?range=30d")
      .then((res) => res.json() as Promise<InsightsPayload>)
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setData(buildFallbackError("30d"));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleRangeChange = (nextRange: InsightsRange) => {
    setRange(nextRange);
    setLoading(true);
    fetch(`/api/insights?range=${nextRange}`)
      .then((res) => res.json() as Promise<InsightsPayload>)
      .then((payload) => {
        setData(payload);
      })
      .catch(() => {
        setData(buildFallbackError(nextRange));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section aria-labelledby="site-insights-heading" className="w-full">
      <SectionHeading
        id="site-insights-heading"
        title="Site Insights"
        rightContent={
          <div
            role="tablist"
            aria-label="Select site insights time range"
            className="inline-flex items-center gap-1 rounded-[5px] border border-border bg-muted/40 p-0.5"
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
                    "rounded-[3px] px-2 py-0.5 font-mono text-[10px] transition-colors",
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
        }
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex flex-col gap-5 p-[var(--padding-desktop)]">
            {loading ? (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="h-[66px] animate-pulse border border-border bg-muted/40 motion-reduce:animate-none" />
                  <div className="h-[66px] animate-pulse border border-border bg-muted/40 motion-reduce:animate-none" />
                  <div className="h-[66px] animate-pulse border border-border bg-muted/40 motion-reduce:animate-none" />
                </div>
                <div className="h-[172px] w-full animate-pulse border border-border bg-muted/40 motion-reduce:animate-none" />
              </div>
            ) : !data?.configured ? (
              <div
                role="status"
                className="border border-dashed border-border p-4 font-sans text-[13px] leading-relaxed text-muted-foreground"
              >
                {data?.error ?? "Analytics data is currently unavailable."}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-2.5">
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
                  <div className="border border-border p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Page Views
                    </div>
                    <div className="mt-1 font-serif text-[26px] leading-none">
                      {data.views !== null ? data.views.toLocaleString() : "—"}
                    </div>
                  </div>
                  <div className="border border-border p-3">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Visits
                    </div>
                    <div className="mt-1 font-serif text-[26px] leading-none">
                      {data.visits !== null
                        ? data.visits.toLocaleString()
                        : "—"}
                    </div>
                  </div>
                </div>

                <TrafficChart daily={data.daily} />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex flex-col gap-4">
                    <MetricBarList
                      title="Countries"
                      items={data.countries}
                      emptyNote="Country headers populate on deployed Vercel requests."
                    />
                    <MetricBarList
                      title="States / Regions"
                      items={data.states}
                      emptyNote="Region headers populate on deployed Vercel requests."
                    />
                  </div>

                  <MetricBarList
                    title="Popular Pages"
                    items={data.popularPages}
                    emptyNote="No page views recorded for this period yet."
                  />
                </div>
              </>
            )}
          </GridBorder>
        </Container>
      </div>
    </section>
  );
}
