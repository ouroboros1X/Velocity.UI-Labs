"use client";

import React, { useState } from "react";
import { Eye } from "lucide-react";

export interface ColorBlindnessPreviewProps {
  className?: string;
}

const MODES = [
  { id: "normal", label: "Normal", primary: "#10b981", danger: "#ef4444" },
  { id: "protanopia", label: "Protanopia", primary: "#bfa145", danger: "#9c8b38" },
  { id: "deuteranopia", label: "Deuteranopia", primary: "#c79b52", danger: "#a68536" },
  { id: "tritanopia", label: "Tritanopia", primary: "#2cb5c7", danger: "#eb4c5a" },
] as const;

export function ColorBlindnessPreview({ className = "" }: ColorBlindnessPreviewProps) {
  const [modeIdx, setModeIdx] = useState(0);
  const current = MODES[modeIdx];

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Eye className="h-4 w-4 text-sky-500" />
          <span>Vision Deficiency Preview</span>
        </div>
        <span className="text-[11px] font-medium text-zinc-500">{current.label}</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div
          className="rounded-xl p-3 text-center text-xs font-semibold text-white"
          style={{ backgroundColor: current.primary }}
        >
          Success State
        </div>
        <div
          className="rounded-xl p-3 text-center text-xs font-semibold text-white"
          style={{ backgroundColor: current.danger }}
        >
          Error State
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setModeIdx(idx)}
            className={`rounded-lg px-2 py-1 text-[11px] font-medium ${
              modeIdx === idx
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
