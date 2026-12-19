"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export interface TagFilterStripProps {
  className?: string;
}

const TAGS = ["React 19", "Tailwind v4", "Accessible", "Dark Mode", "Zero Deps"];

export function TagFilterStrip({ className = "" }: TagFilterStripProps) {
  const [selected, setSelected] = useState<string[]>(["React 19", "Dark Mode"]);

  const toggle = (tag: string) => {
    setSelected((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white p-2.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      {TAGS.map((tag) => {
        const active = selected.includes(tag);
        return (
          <button
            key={tag}
            type="button"
            onClick={() => toggle(tag)}
            className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
              active
                ? "border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900"
            }`}
          >
            {tag}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button
          type="button"
          onClick={() => setSelected([])}
          className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          <X className="h-3 w-3" />
          Clear ({selected.length})
        </button>
      )}
    </div>
  );
}
