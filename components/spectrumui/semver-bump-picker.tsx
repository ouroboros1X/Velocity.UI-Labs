"use client";

import React, { useState } from "react";
import { Tag } from "lucide-react";

export interface SemverBumpPickerProps {
  className?: string;
}

const BUMPS = [
  { id: "patch", label: "Patch", next: "v2.18.5" },
  { id: "minor", label: "Minor", next: "v2.19.0" },
  { id: "major", label: "Major", next: "v3.0.0" },
  { id: "beta", label: "Pre-release", next: "v2.19.0-beta.1" },
] as const;

export function SemverBumpPicker({ className = "" }: SemverBumpPickerProps) {
  const [selected, setSelected] = useState<(typeof BUMPS)[number]>(BUMPS[1]);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Tag className="h-4 w-4 text-emerald-500" />
          <span>Release Version Bump</span>
        </div>
        <span className="font-mono text-xs text-zinc-500">v2.18.4 → {selected.next}</span>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {BUMPS.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setSelected(b)}
            className={`rounded-lg border px-2 py-2 text-center text-xs font-medium transition ${
              selected.id === b.id
                ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-lg bg-zinc-950 px-3 py-2 font-mono text-[11px] text-emerald-300">
        git tag -a {selected.next} -m "Release {selected.next}"
      </div>
    </div>
  );
}
