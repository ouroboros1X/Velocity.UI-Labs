"use client";

import React, { useState } from "react";

export interface HttpStatusBadgeProps {
  className?: string;
}

const CODES = [
  { code: 200, text: "OK", tone: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  { code: 201, text: "Created", tone: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  { code: 304, text: "Not Modified", tone: "bg-sky-500/15 text-sky-600 dark:text-sky-400" },
  { code: 401, text: "Unauthorized", tone: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
  { code: 429, text: "Too Many Requests", tone: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
  { code: 502, text: "Bad Gateway", tone: "bg-rose-500/15 text-rose-600 dark:text-rose-400" },
] as const;

export function HttpStatusBadge({ className = "" }: HttpStatusBadgeProps) {
  const [idx, setIdx] = useState(0);
  const current = CODES[idx];

  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % CODES.length)}
      className={`inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900 ${className}`}
    >
      <span className={`rounded-full px-2 py-0.5 font-mono font-bold ${current.tone}`}>
        {current.code}
      </span>
      <span className="font-medium">{current.text}</span>
    </button>
  );
}
