"use client";

import React, { useState } from "react";

export interface ProgressSegment {
  label: string;
  value: number;
  color: string;
}

export interface SegmentedProgressBarProps {
  segments?: ProgressSegment[];
  className?: string;
}

const DEFAULT_SEGMENTS: ProgressSegment[] = [
  { label: "Components", value: 46, color: "#6366f1" },
  { label: "Blocks", value: 29, color: "#10b981" },
  { label: "Registry", value: 15, color: "#f59e0b" },
];

export function SegmentedProgressBar({
  segments = DEFAULT_SEGMENTS,
  className = "",
}: SegmentedProgressBarProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const total = segments.reduce((sum, s) => sum + s.value, 0);

  return (
    <div className={`w-full max-w-sm space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Storage Allocation</span>
        <span className="font-mono text-[11px] text-zinc-500">
          {hoverIdx !== null ? `${segments[hoverIdx].label}: ${segments[hoverIdx].value}%` : `${total}% used`}
        </span>
      </div>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
        {segments.map((seg, idx) => (
          <div
            key={seg.label}
            onMouseEnter={() => setHoverIdx(idx)}
            onMouseLeave={() => setHoverIdx(null)}
            style={{ width: `${seg.value}%`, backgroundColor: seg.color }}
            className="h-full cursor-pointer transition-opacity hover:opacity-85"
          />
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-1">
        {segments.map((seg, idx) => (
          <button
            key={seg.label}
            type="button"
            onMouseEnter={() => setHoverIdx(idx)}
            onMouseLeave={() => setHoverIdx(null)}
            className="inline-flex items-center gap-1.5 text-[11px] text-zinc-600 dark:text-zinc-400"
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: seg.color }} />
            <span>{seg.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
