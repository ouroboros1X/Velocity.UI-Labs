"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";

export interface MultiSelectPillsProps {
  options?: string[];
  className?: string;
}

const DEFAULT_OPTIONS = ["React", "TypeScript", "Tailwind", "Next.js", "Radix UI", "MCP"];

export function MultiSelectPills({
  options = DEFAULT_OPTIONS,
  className = "",
}: MultiSelectPillsProps) {
  const [selected, setSelected] = useState<string[]>(["React", "TypeScript"]);
  const [query, setQuery] = useState("");

  const toggle = (item: string) =>
    setSelected((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  const filtered = options.filter((o) => o.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={`w-full max-w-sm space-y-2 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex flex-wrap gap-1.5">
        {selected.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1 rounded-md bg-indigo-500/10 px-2 py-0.5 font-medium text-indigo-700 dark:text-indigo-300"
          >
            {item}
            <button type="button" onClick={() => toggle(item)} aria-label={`Remove ${item}`}>
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter stack..."
        className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
      />

      <div className="grid grid-cols-2 gap-1">
        {filtered.map((opt) => {
          const on = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition ${
                on ? "bg-zinc-900 text-white dark:bg-zinc-800" : "bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300"
              }`}
            >
              <span>{opt}</span>
              {on && <Check className="h-3 w-3 text-emerald-400" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
