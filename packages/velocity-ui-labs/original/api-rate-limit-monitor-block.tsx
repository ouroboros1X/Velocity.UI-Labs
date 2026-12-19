"use client";

import React, { useState } from "react";
import { Gauge } from "lucide-react";

export type ApiRateLimitMonitorBlockVariant = "Live" | "Compact";

export interface ApiRateLimitMonitorBlockProps {
  variant?: ApiRateLimitMonitorBlockVariant;
  className?: string;
}

const ROUTES = [
  { route: "/v1/registry", rpm: 840, limit: 1000 },
  { route: "/v1/mcp/search", rpm: 420, limit: 1000 },
  { route: "/v1/auth/token", rpm: 190, limit: 500 },
];

export function ApiRateLimitMonitorBlock({
  variant = "Live",
  className = "",
}: ApiRateLimitMonitorBlockProps) {
  const [burstCap, setBurstCap] = useState(1000);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Gauge className="h-4 w-4 text-sky-500" />
          <span>API Rate Limit Monitor ({variant})</span>
        </div>
        <span className="font-mono text-xs text-zinc-500">Burst Cap: {burstCap} req/min</span>
      </div>

      <input
        type="range"
        min={500}
        max={2000}
        step={100}
        value={burstCap}
        onChange={(e) => setBurstCap(Number(e.target.value))}
        className="mb-4 w-full accent-sky-500"
      />

      <div className="space-y-3">
        {ROUTES.map((r) => {
          const pct = Math.min(100, Math.round((r.rpm / burstCap) * 100));
          return (
            <div key={r.route}>
              <div className="flex justify-between text-xs">
                <code className="font-mono">{r.route}</code>
                <span className="tabular-nums text-zinc-500">
                  {r.rpm} / {burstCap} rpm ({pct}%)
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  className={`h-full rounded-full ${pct > 80 ? "bg-rose-500" : "bg-sky-500"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
