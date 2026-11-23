"use client";

import { useEffect, useState } from "react";

export function VisitTracker({ initialCount }: { initialCount?: number | null }) {
  const [count, setCount] = useState<number | null>(initialCount ?? null);

  useEffect(() => {
    try {
      const alreadyTracked = sessionStorage.getItem("visit_registered");
      if (!alreadyTracked) {
        fetch("/api/visit", { method: "POST" })
          .then((res) => res.json())
          .then((data) => {
            if (typeof data.count === "number") {
              setCount(data.count);
            }
            sessionStorage.setItem("visit_registered", "true");
          })
          .catch(() => {});
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  const formatted =
    typeof count === "number"
      ? `VISITORS ${new Intl.NumberFormat("en-IN", { minimumIntegerDigits: 6 }).format(count)}`
      : "VISITORS —";

  return (
    <span
      className="inline-flex items-center rounded-[var(--radius-chip)] border border-line-strong px-2.5 py-1 font-mono text-[11px] text-dim"
      aria-label="Unique visitor counter"
    >
      {formatted}
    </span>
  );
}
