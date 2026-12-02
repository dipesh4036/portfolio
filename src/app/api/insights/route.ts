import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export type InsightsRange = "today" | "7d" | "30d";

export interface InsightsMetricItem {
  label: string;
  count: number;
}

export interface InsightsPayload {
  configured: boolean;
  range: InsightsRange;
  visitors: number | null;
  views: number | null;
  visits: number | null;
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
  for (let i = 0; i < days; i++) {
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

  const visitorHash = crypto
    .createHash("sha256")
    .update(`${ip}:${ua}`)
    .digest("hex")
    .slice(0, 16);

  const visitBucket = Math.floor(Date.now() / (30 * 60 * 1000));
  const visitHash = `${visitorHash}:${visitBucket}`;

  try {
    await redisPipeline(config, [
      ["INCR", `insights:views:${today}`],
      ["PFADD", `insights:visitors:${today}`, visitorHash],
      ["PFADD", `insights:visits:${today}`, visitHash],
      ["ZINCRBY", `insights:pages:${today}`, 1, pathname],
      ["EXPIRE", `insights:views:${today}`, 60 * 60 * 24 * 45],
      ["EXPIRE", `insights:visitors:${today}`, 60 * 60 * 24 * 45],
      ["EXPIRE", `insights:visits:${today}`, 60 * 60 * 24 * 45],
      ["EXPIRE", `insights:pages:${today}`, 60 * 60 * 24 * 45],
    ]);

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
      popularPages: [],
      error:
        "Free analytics storage is not connected yet. Add Upstash Redis in Vercel Storage (UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN) to view live metrics here.",
    } satisfies InsightsPayload);
  }

  const days = range === "today" ? 1 : range === "7d" ? 7 : 30;
  const dateKeys = getDateKeys(days);

  try {
    const viewCmds = dateKeys.map((d) => ["GET", `insights:views:${d}`]);
    const visitorKeys = dateKeys.map((d) => `insights:visitors:${d}`);
    const visitKeys = dateKeys.map((d) => `insights:visits:${d}`);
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
      ["PFCOUNT", ...visitorKeys],
      ["PFCOUNT", ...visitKeys],
      ...pageCmds,
    ];

    const results = await redisPipeline(config, commands);

    let offset = 0;
    let totalViews = 0;
    for (let i = 0; i < dateKeys.length; i++) {
      totalViews += Number(results[offset + i]?.result ?? 0) || 0;
    }
    offset += dateKeys.length;

    const visitors = Number(results[offset]?.result ?? 0) || 0;
    offset += 1;

    const visits = Number(results[offset]?.result ?? 0) || 0;
    offset += 1;

    const pageResults = results
      .slice(offset, offset + dateKeys.length)
      .map((r) => r?.result);

    return NextResponse.json({
      configured: true,
      range,
      visitors,
      views: totalViews,
      visits,
      popularPages: aggregateZSets(pageResults),
    } satisfies InsightsPayload);
  } catch (err) {
    return NextResponse.json({
      configured: false,
      range,
      visitors: null,
      views: null,
      visits: null,
      popularPages: [],
      error:
        err instanceof Error
          ? err.message
          : "Unable to read analytics from Redis.",
    } satisfies InsightsPayload);
  }
}
