"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function InsightsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (!pathname || lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    fetch("/api/insights", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname }),
      keepalive: true,
    }).catch(() => {
      // Ignore tracking failures
    });
  }, [pathname]);

  return null;
}

