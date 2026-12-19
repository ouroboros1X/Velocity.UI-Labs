"use client";

import React, { useState } from "react";

export interface BorderRadiusInspectorProps {
  className?: string;
}

export function BorderRadiusInspector({ className = "" }: BorderRadiusInspectorProps) {
  const [radius, setRadius] = useState(14);

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="font-semibold">Radius Scale</span>
        <code className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">{radius}px</code>
      </div>

      <div className="flex h-20 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900">
        <div
          className="flex h-12 w-28 items-center justify-center border-2 border-indigo-500 bg-indigo-500/15 font-mono text-[11px] font-semibold"
          style={{ borderRadius: radius }}
        >
          rounded-[{radius}px]
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={24}
        step={2}
        value={radius}
        onChange={(e) => setRadius(Number(e.target.value))}
        className="mt-3 w-full accent-indigo-500"
      />
    </div>
  );
}
