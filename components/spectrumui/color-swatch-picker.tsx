"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export interface ColorSwatchPickerProps {
  className?: string;
}

const SWATCHES = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#06b6d4", "#ec4899"];

export function ColorSwatchPicker({ className = "" }: ColorSwatchPickerProps) {
  const [selected, setSelected] = useState(SWATCHES[0]);

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-1.5">
        {SWATCHES.map((hex) => (
          <button
            key={hex}
            type="button"
            aria-label={`Select ${hex}`}
            onClick={() => setSelected(hex)}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-black/10 transition hover:scale-110"
            style={{ backgroundColor: hex }}
          >
            {selected === hex && <Check className="h-3.5 w-3.5 text-white drop-shadow" />}
          </button>
        ))}
      </div>
      <span className="font-mono text-[11px] font-semibold">{selected}</span>
    </div>
  );
}
