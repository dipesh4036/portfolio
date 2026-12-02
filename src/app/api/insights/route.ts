import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export type InsightsRange = "today" | "7d" | "30d";

export interface InsightsMetricItem {
  label: string;
  count: number;
}

export interface InsightsDailyPoint {
  date: string;
  views: number;
  visitors: number;
}

export interface InsightsPayload {
  configured: boolean;
  range: InsightsRange;
  visitors: number | null;
  views: number | null;
  visits: number | null;
  daily: InsightsDailyPoint[];
  countries: InsightsMetricItem[];
  states: InsightsMetricItem[];
  popularPages: InsightsMetricItem[];
  error?: string;
}

function getRedisConfig(): { url: string; token: string } | null {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL
  )?.trim();
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN
  )?.trim();

  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

async function redisPipeline(
  config: { url: string; token: string },
  commands: Array<Array<string | number>>
): Promise<Array<{ result?: unknown; error?: string }>> {
  const response = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Redis REST HTTP ${response.status}`);
  }

  return (await response.json()) as Array<{ result?: unknown; error?: string }>;
}

function getDateKeys(days: number): string[] {
  const keys: string[] = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setUTCDate(d.getUTCDate() - i);
    keys.push(d.toISOString().slice(0, 10));
  }
  return keys;
}

function parseZRangeWithScores(raw: unknown): InsightsMetricItem[] {
  if (!Array.isArray(raw)) return [];
  const items: InsightsMetricItem[] = [];
  for (let i = 0; i < raw.length; i += 2) {
    const label = raw[i];
    const score = raw[i + 1];
    if (typeof label === "string") {
      items.push({ label, count: Number(score) || 0 });
    }
  }
  return items;
}

function aggregateZSets(chunks: unknown[]): InsightsMetricItem[] {
  const totals = new Map<string, number>();
  for (const chunk of chunks) {
    for (const item of parseZRangeWithScores(chunk)) {
      totals.set(item.label, (totals.get(item.label) ?? 0) + item.count);
    }
  }
  return Array.from(totals.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
}

const countryDisplay = new Intl.DisplayNames(["en"], { type: "region" });

function formatCountryName(code: string): string {
  if (!code || code === "Unknown") return "Unknown";
  try {
    return countryDisplay.of(code.toUpperCase()) ?? code;
  } catch {
    return code;
  }
}

export async function POST(request: NextRequest) {
  const config = getRedisConfig();
  if (!config) {
    return NextResponse.json({ tracked: false }, { status: 200 });
  }

  let pathname = "/";
  try {
    const body = (await request.json()) as { path?: string };
    if (typeof body.path === "string" && body.path.startsWith("/")) {
      pathname = body.path.slice(0, 120);
    }
  } catch {
    // Default to "/"
  }

  const today = new Date().toISOString().slice(0, 10);
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const ua = request.headers.get("user-agent") ?? "unknown";

  const rawCountry = request.headers.get("x-vercel-ip-country")?.trim();
  const rawRegion = request.headers.get("x-vercel-ip-country-region")?.trim();
  const countryLabel = rawCountry ? formatCountryName(rawCountry) : null;
  const stateLabel =
    rawRegion && rawCountry
      ? `${decodeURIComponent(rawRegion)}, ${rawCountry.toUpperCase()}`
      : rawRegion
        ? decodeURIComponent(rawRegion)
        : null;

  const visitorHash = crypto
    .createHash("sha256")
    .update(`${ip}:${ua}`)
    .digest("hex")
    .slice(0, 16);

  const visitBucket = Math.floor(Date.now() / (30 * 60 * 1000));
  const visitHash = `${visitorHash}:${visitBucket}`;
  const ttlSeconds = 60 * 60 * 24 * 45;

  const commands: Array<Array<string | number>> = [
    ["INCR", `insights:views:${today}`],
    ["PFADD", `insights:visitors:${today}`, visitorHash],
    ["PFADD", `insights:visits:${today}`, visitHash],
    ["ZINCRBY", `insights:pages:${today}`, 1, pathname],
    ["EXPIRE", `insights:views:${today}`, ttlSeconds],
    ["EXPIRE", `insights:visitors:${today}`, ttlSeconds],
    ["EXPIRE", `insights:visits:${today}`, ttlSeconds],
    ["EXPIRE", `insights:pages:${today}`, ttlSeconds],
  ];

  if (countryLabel) {
    commands.push(["ZINCRBY", `insights:countries:${today}`, 1, countryLabel]);
    commands.push(["EXPIRE", `insights:countries:${today}`, ttlSeconds]);
  }

  if (stateLabel) {
    commands.push(["ZINCRBY", `insights:states:${today}`, 1, stateLabel]);
    commands.push(["EXPIRE", `insights:states:${today}`, ttlSeconds]);
  }

  try {
    await redisPipeline(config, commands);
    return NextResponse.json({ tracked: true }, { status: 200 });
  } catch {
    return NextResponse.json({ tracked: false }, { status: 200 });
  }
}

export async function GET(request: NextRequest) {
  const rawRange = request.nextUrl.searchParams.get("range");
  const range: InsightsRange =
    rawRange === "today" || rawRange === "7d" || rawRange === "30d"
      ? rawRange
      : "30d";

  const config = getRedisConfig();
  if (!config) {
    return NextResponse.json({
      configured: false,
      range,
      visitors: null,
      views: null,
      visits: null,
      daily: [],
      countries: [],
      states: [],
      popularPages: [],
      error:
        "Free analytics storage is not connected yet. Add Upstash Redis in Vercel Storage to view live metrics.",
    } satisfies InsightsPayload);
  }

  const days = range === "today" ? 1 : range === "7d" ? 7 : 30;
  const dateKeys = getDateKeys(days);

  try {
    const viewCmds = dateKeys.map((d) => ["GET", `insights:views:${d}`]);
    const dailyVisitorCmds = dateKeys.map((d) => [
      "PFCOUNT",
      `insights:visitors:${d}`,
    ]);
    const visitorKeys = dateKeys.map((d) => `insights:visitors:${d}`);
    const visitKeys = dateKeys.map((d) => `insights:visits:${d}`);
    const countryCmds = dateKeys.map((d) => [
      "ZRANGE",
      `insights:countries:${d}`,
      0,
      9,
      "REV",
      "WITHSCORES",
    ]);
    const stateCmds = dateKeys.map((d) => [
      "ZRANGE",
      `insights:states:${d}`,
      0,
      9,
      "REV",
      "WITHSCORES",
    ]);
    const pageCmds = dateKeys.map((d) => [
      "ZRANGE",
      `insights:pages:${d}`,
      0,
      9,
      "REV",
      "WITHSCORES",
    ]);

    const commands: Array<Array<string | number>> = [
      ...viewCmds,
      ...dailyVisitorCmds,
      ["PFCOUNT", ...visitorKeys],
      ["PFCOUNT", ...visitKeys],
      ...countryCmds,
      ...stateCmds,
      ...pageCmds,
    ];

    const results = await redisPipeline(config, commands);

    let offset = 0;
    const dailyViews: number[] = [];
    let totalViews = 0;
    for (let i = 0; i < dateKeys.length; i++) {
      const val = Number(results[offset + i]?.result ?? 0) || 0;
      dailyViews.push(val);
      totalViews += val;
    }
    offset += dateKeys.length;

    const dailyVisitors: number[] = [];
    for (let i = 0; i < dateKeys.length; i++) {
      dailyVisitors.push(Number(results[offset + i]?.result ?? 0) || 0);
    }
    offset += dateKeys.length;

    const visitors = Number(results[offset]?.result ?? 0) || 0;
    offset += 1;

    const visits = Number(results[offset]?.result ?? 0) || 0;
    offset += 1;

    const countryResults = results
      .slice(offset, offset + dateKeys.length)
      .map((r) => r?.result);
    offset += dateKeys.length;

    const stateResults = results
      .slice(offset, offset + dateKeys.length)
      .map((r) => r?.result);
    offset += dateKeys.length;

    const pageResults = results
      .slice(offset, offset + dateKeys.length)
      .map((r) => r?.result);

    const daily: InsightsDailyPoint[] = dateKeys.map((date, idx) => ({
      date,
      views: dailyViews[idx] ?? 0,
      visitors: dailyVisitors[idx] ?? 0,
    }));

    return NextResponse.json({
      configured: true,
      range,
      visitors,
      views: totalViews,
      visits,
      daily,
      countries: aggregateZSets(countryResults),
      states: aggregateZSets(stateResults),
      popularPages: aggregateZSets(pageResults),
    } satisfies InsightsPayload);
  } catch (err) {
    return NextResponse.json({
      configured: false,
      range,
      visitors: null,
      views: null,
      visits: null,
      daily: [],
      countries: [],
      states: [],
      popularPages: [],
      error:
        err instanceof Error
          ? err.message
          : "Unable to read analytics from Redis.",
    } satisfies InsightsPayload);
  }
}
