"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";

export interface FontScalePreviewProps {
  className?: string;
}

const RATIOS = [
  { label: "1.125", name: "Major Second", h1: 20, h2: 18, body: 16 },
  { label: "1.250", name: "Major Third", h1: 25, h2: 20, body: 16 },
  { label: "1.333", name: "Perfect Fourth", h1: 28, h2: 21, body: 16 },
] as const;

export function FontScalePreview({ className = "" }: FontScalePreviewProps) {
  const [idx, setIdx] = useState(1);
  const scale = RATIOS[idx];

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
          <Type className="h-4 w-4 text-indigo-500" />
          Type Scale ({scale.name})
        </span>
        <div className="flex gap-1">
          {RATIOS.map((r, i) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                idx === i
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5 rounded-xl bg-zinc-50 p-3 dark:bg-zinc-900">
        <div className="font-bold leading-tight" style={{ fontSize: scale.h1 }}>
          Heading H1 · {scale.h1}px
        </div>
        <div className="font-semibold text-zinc-700 dark:text-zinc-300" style={{ fontSize: scale.h2 }}>
          Subheading H2 · {scale.h2}px
        </div>
        <div className="text-zinc-500" style={{ fontSize: scale.body }}>
          Body copy · {scale.body}px
        </div>
      </div>
    </div>
  );
}
