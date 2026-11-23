import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { supabaseServer } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const userAgent = req.headers.get("user-agent") || "";
    // Skip bots and preview crawlers
    if (/bot|crawl|spider|preview|headless/i.test(userAgent)) {
      return NextResponse.json({ count: null });
    }

    const cookieStore = await cookies();
    let vid = cookieStore.get("vid")?.value;
    let isNew = false;

    if (!vid) {
      vid = crypto.randomUUID();
      isNew = true;
    }

    let count: number | null = null;

    if (supabaseServer) {
      if (isNew) {
        const { data, error } = await supabaseServer.rpc("register_visit", {
          p_id: vid,
        });
        if (!error && typeof data === "number") {
          count = data;
        }
      } else {
        const { data, error } = await supabaseServer.rpc("visitor_count");
        if (!error && typeof data === "number") {
          count = data;
        }
      }
    }

    const res = NextResponse.json({ count });

    if (isNew) {
      res.cookies.set("vid", vid, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 365 * 24 * 60 * 60,
        path: "/",
      });
    }

    return res;
  } catch {
    return NextResponse.json({ count: null }, { status: 200 });
  }
}
