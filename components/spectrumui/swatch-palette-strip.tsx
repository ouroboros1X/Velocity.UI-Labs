"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

const SWATCHES = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#ef4444", "#8b5cf6", "#18181b"];

export interface SwatchPaletteStripProps {
  defaultColor?: string;
  className?: string;
}

export function SwatchPaletteStrip({ defaultColor = "#6366f1", className = "" }: SwatchPaletteStripProps) {
  const [color, setColor] = useState(defaultColor);

  return (
    <div className={`inline-flex flex-col gap-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Accent Swatch</span>
        <span className="font-mono text-[11px] text-zinc-500">{color}</span>
      </div>
      <div className="flex items-center gap-2">
        {SWATCHES.map((hex) => {
          const active = color === hex;
          return (
            <button
              key={hex}
              type="button"
              aria-label={`Select ${hex}`}
              onClick={() => setColor(hex)}
              style={{ backgroundColor: hex }}
              className={`flex h-6 w-6 items-center justify-center rounded-full text-white transition-transform hover:scale-110 focus:outline-none ${
                active ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-zinc-950" : ""
              }`}
            >
              {active && <Check className="h-3 w-3" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
