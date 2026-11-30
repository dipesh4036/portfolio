import { NextResponse } from "next/server";

export interface InsightsPayload {
  configured: boolean;
  provider?: string;
  views: number | null;
  visitors: number | null;
  popularPages: Array<{ path: string; views: number }>;
  message?: string;
}

export async function GET() {
  const analyticsToken = process.env.ANALYTICS_API_TOKEN;
  const analyticsEndpoint = process.env.ANALYTICS_API_URL;

  if (!analyticsToken || !analyticsEndpoint) {
    const payload: InsightsPayload = {
      configured: false,
      provider: "vercel",
      views: null,
      visitors: null,
      popularPages: [],
      message:
        "Vercel Web Analytics is enabled. View live traffic in your Vercel Dashboard, or configure ANALYTICS_API_URL and ANALYTICS_API_TOKEN to stream metrics here.",
    };
    return NextResponse.json(payload);
  }

  try {
    const response = await fetch(analyticsEndpoint, {
      headers: {
        Authorization: `Bearer ${analyticsToken}`,
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return NextResponse.json({
        configured: false,
        views: null,
        visitors: null,
        popularPages: [],
        message: `Analytics endpoint returned HTTP ${response.status}.`,
      } satisfies InsightsPayload);
    }

    const data = (await response.json()) as {
      views?: number;
      visitors?: number;
      popularPages?: Array<{ path: string; views: number }>;
    };

    return NextResponse.json({
      configured: true,
      provider: "vercel",
      views: typeof data.views === "number" ? data.views : null,
      visitors: typeof data.visitors === "number" ? data.visitors : null,
      popularPages: Array.isArray(data.popularPages) ? data.popularPages : [],
    } satisfies InsightsPayload);
  } catch {
    return NextResponse.json({
      configured: false,
      views: null,
      visitors: null,
      popularPages: [],
      message: "Unable to reach configured analytics endpoint.",
    } satisfies InsightsPayload);
  }
}
