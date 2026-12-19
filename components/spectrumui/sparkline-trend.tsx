"use client";

import React, { useState } from "react";

export interface SparklineTrendProps {
  data?: number[];
  label?: string;
  className?: string;
}

const DEFAULT_SERIES = [24, 31, 28, 42, 39, 54, 48, 63, 59, 72, 68, 84];

export function SparklineTrend({
  data = DEFAULT_SERIES,
  label = "Edge Throughput",
  className = "",
}: SparklineTrendProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const w = 240;
  const h = 72;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(1, max - min);

  const pts = data.map((v, i) => ({
    x: (i / Math.max(1, data.length - 1)) * w,
    y: h - 8 - ((v - min) / span) * (h - 16),
    v,
  }));

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${w},${h} L0,${h} Z`;
  const activePt = hoverIdx !== null ? pts[hoverIdx] : pts[pts.length - 1];

  return (
    <div className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-2 flex items-center justify-between">
        <span className="font-medium text-zinc-600 dark:text-zinc-400">{label}</span>
        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{activePt.v}k/s</span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-20 w-full overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="velSparkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#velSparkGrad)" />
        <path d={linePath} fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={activePt.x} cy={activePt.y} r="3.5" fill="#6366f1" stroke="#fff" strokeWidth="1.5" />
        {pts.map((p, i) => (
          <rect
            key={i}
            x={p.x - w / (pts.length * 2)}
            y={0}
            width={w / pts.length}
            height={h}
            fill="transparent"
            onMouseEnter={() => setHoverIdx(i)}
            className="cursor-crosshair"
          />
        ))}
      </svg>
    </div>
  );
}
