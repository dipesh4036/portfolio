import { NextResponse } from "next/server";

export interface InsightsPayload {
  configured: boolean;
  provider?: string;
  views: number | null;
  visitors: number | null;
  popularPages: Array<{ path: string; views: number }>;
}

export async function GET() {
  const payload: InsightsPayload = {
    configured: true,
    provider: "vercel",
    views: null,
    visitors: null,
    popularPages: [],
  };
  return NextResponse.json(payload);
}
