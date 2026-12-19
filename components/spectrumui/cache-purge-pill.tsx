"use client";

import React, { useState } from "react";
import { Check, Flame } from "lucide-react";

export interface CachePurgePillProps {
  className?: string;
}

const TARGETS = ["All Routes", "Static Assets", "API Cache"] as const;

export function CachePurgePill({ className = "" }: CachePurgePillProps) {
  const [target, setTarget] = useState<(typeof TARGETS)[number]>("All Routes");
  const [purged, setPurged] = useState(false);

  const handlePurge = () => {
    setPurged(true);
    setTimeout(() => setPurged(false), 1600);
  };

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-2 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <select
        value={target}
        onChange={(e) => setTarget(e.target.value as (typeof TARGETS)[number])}
        className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs outline-none dark:border-zinc-800 dark:bg-zinc-900"
      >
        {TARGETS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={handlePurge}
        className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white transition hover:bg-rose-500"
      >
        {purged ? <Check className="h-3.5 w-3.5" /> : <Flame className="h-3.5 w-3.5" />}
        {purged ? `Purged ${target}` : "Purge Edge Cache"}
      </button>
    </div>
  );
}
