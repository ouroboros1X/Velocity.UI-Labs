"use client";

import React, { useState } from "react";

export interface ToastPositionPickerProps {
  className?: string;
}

const POSITIONS = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
] as const;

export function ToastPositionPicker({ className = "" }: ToastPositionPickerProps) {
  const [pos, setPos] = useState<(typeof POSITIONS)[number]>("bottom-right");

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="font-semibold">Toast Placement</span>
        <code className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">{pos}</code>
      </div>

      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-900">
        {POSITIONS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPos(p)}
            className={`rounded-lg py-2 text-[10px] font-medium transition ${
              pos === p
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-950 dark:text-zinc-400"
            }`}
          >
            {p.replace("-", " ")}
          </button>
        ))}
      </div>
    </div>
  );
}
