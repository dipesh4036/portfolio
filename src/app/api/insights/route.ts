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
  countries: InsightsMetricItem[];
  popularPages: InsightsMetricItem[];
  error?: string;
}

const DEFAULT_UMAMI_WEBSITE_ID = "d2490055-28ad-4aac-b8d2-c1fd091362c2";

type UmamiStatField = number | { value?: number } | undefined;

function extractNumber(val: UmamiStatField): number | null {
  if (typeof val === "number") return val;
  if (val && typeof val.value === "number") return val.value;
  return null;
}

function getRangeWindow(range: InsightsRange): {
  startAt: number;
  endAt: number;
} {
  const now = new Date();
  const endAt = now.getTime();

  if (range === "today") {
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);
    return { startAt: startOfDay.getTime(), endAt };
  }

  const days = range === "7d" ? 7 : 30;
  return { startAt: endAt - days * 24 * 60 * 60 * 1000, endAt };
}

function parseMetricsList(raw: unknown): InsightsMetricItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is { x: string; y: number } =>
        Boolean(item) &&
        typeof (item as { x?: unknown }).x === "string" &&
        typeof (item as { y?: unknown }).y === "number"
    )
    .map((item) => ({ label: item.x, count: item.y }));
}

export async function GET(request: NextRequest) {
  const rawRange = request.nextUrl.searchParams.get("range");
  const range: InsightsRange =
    rawRange === "today" || rawRange === "7d" || rawRange === "30d"
      ? rawRange
      : "30d";

  const apiKey = (
    process.env.UMAMI_API_KEY ?? process.env.ANALYTICS_API_TOKEN
  )?.trim();
  const websiteId = (
    process.env.UMAMI_WEBSITE_ID ??
    process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ??
    DEFAULT_UMAMI_WEBSITE_ID
  ).trim();
  const apiBase = (
    process.env.UMAMI_API_URL ?? "https://api.umami.is/v1"
  ).replace(/\/$/, "");

  if (!apiKey) {
    return NextResponse.json({
      configured: false,
      range,
      visitors: null,
      views: null,
      visits: null,
      countries: [],
      popularPages: [],
      error:
        "UMAMI_API_KEY is not configured on the server. Add it in .env / Vercel Environment Variables.",
    } satisfies InsightsPayload);
  }

  const { startAt, endAt } = getRangeWindow(range);
  const headers = {
    Accept: "application/json",
    Authorization: `Bearer ${apiKey}`,
    "x-umami-api-key": apiKey,
  };

  try {
    const [statsRes, countriesRes, pagesRes] = await Promise.all([
      fetch(
        `${apiBase}/websites/${websiteId}/stats?startAt=${startAt}&endAt=${endAt}`,
        { headers, next: { revalidate: 120 } }
      ),
      fetch(
        `${apiBase}/websites/${websiteId}/metrics?type=country&startAt=${startAt}&endAt=${endAt}&limit=5`,
        { headers, next: { revalidate: 120 } }
      ),
      fetch(
        `${apiBase}/websites/${websiteId}/metrics?type=path&startAt=${startAt}&endAt=${endAt}&limit=5`,
        { headers, next: { revalidate: 120 } }
      ),
    ]);

    if (!statsRes.ok) {
      const statusText =
        statsRes.status === 401 || statsRes.status === 403
          ? "Umami API authentication failed (check UMAMI_API_KEY and plan permissions)."
          : statsRes.status === 429
            ? "Umami API rate limit reached. Please try again shortly."
            : `Umami API returned HTTP ${statsRes.status}.`;

      return NextResponse.json({
        configured: false,
        range,
        visitors: null,
        views: null,
        visits: null,
        countries: [],
        popularPages: [],
        error: statusText,
      } satisfies InsightsPayload);
    }

    const stats = (await statsRes.json()) as {
      visitors?: UmamiStatField;
      pageviews?: UmamiStatField;
      visits?: UmamiStatField;
    };

    const countries = countriesRes.ok
      ? parseMetricsList(await countriesRes.json())
      : [];
    const popularPages = pagesRes.ok
      ? parseMetricsList(await pagesRes.json())
      : [];

    return NextResponse.json({
      configured: true,
      range,
      visitors: extractNumber(stats.visitors),
      views: extractNumber(stats.pageviews),
      visits: extractNumber(stats.visits),
      countries,
      popularPages,
    } satisfies InsightsPayload);
  } catch {
    return NextResponse.json({
      configured: false,
      range,
      visitors: null,
      views: null,
      visits: null,
      countries: [],
      popularPages: [],
      error: "Unable to connect to the Umami API.",
    } satisfies InsightsPayload);
  }
}
