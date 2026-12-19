"use client";

import React, { useState } from "react";
import { Activity } from "lucide-react";

export interface LatencySparklineCardProps {
  className?: string;
}

const REGIONS = {
  "us-east": { p50: 14, p95: 38, p99: 72, points: [16, 15, 19, 14, 13, 18, 15, 14, 17, 14] },
  "eu-west": { p50: 21, p95: 49, p99: 88, points: [24, 22, 26, 20, 23, 25, 21, 19, 22, 21] },
  "ap-south": { p50: 29, p95: 64, p99: 112, points: [34, 31, 29, 36, 30, 28, 32, 27, 30, 29] },
} as const;

type RegionKey = keyof typeof REGIONS;

export function LatencySparklineCard({ className = "" }: LatencySparklineCardProps) {
  const [region, setRegion] = useState<RegionKey>("us-east");
  const data = REGIONS[region];
  const max = Math.max(...data.points, 1);

  const polyline = data.points
    .map((v, i) => {
      const x = (i / (data.points.length - 1)) * 180;
      const y = 44 - (v / max) * 34;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Activity className="h-4 w-4 text-emerald-500" />
          <span>Edge API Latency</span>
        </div>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value as RegionKey)}
          className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] outline-none dark:border-zinc-800 dark:bg-zinc-900"
        >
          <option value="us-east">us-east</option>
          <option value="eu-west">eu-west</option>
          <option value="ap-south">ap-south</option>
        </select>
      </div>

      <div className="mt-3 rounded-xl bg-zinc-50 p-3 dark:bg-zinc-900/60">
        <svg viewBox="0 0 180 48" className="h-12 w-full overflow-visible">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-emerald-500"
            points={polyline}
          />
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">p50</div>
          <div className="font-mono font-semibold">{data.p50}ms</div>
        </div>
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">p95</div>
          <div className="font-mono font-semibold">{data.p95}ms</div>
        </div>
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-[10px] text-zinc-500">p99</div>
          <div className="font-mono font-semibold">{data.p99}ms</div>
        </div>
      </div>
    </div>
  );
}
