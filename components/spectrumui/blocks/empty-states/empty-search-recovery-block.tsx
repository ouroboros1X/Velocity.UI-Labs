"use client";

import React, { useState } from "react";
import { RotateCcw, SearchX } from "lucide-react";

export type EmptySearchRecoveryBlockVariant = "Suggested" | "Minimal";

export interface EmptySearchRecoveryBlockProps {
  variant?: EmptySearchRecoveryBlockVariant;
  className?: string;
}

const SUGGESTIONS = ["cron-schedule-builder", "pricing-tier-comparison-block", "jwt-token-decoder"];

export function EmptySearchRecoveryBlock({
  variant = "Suggested",
  className = "",
}: EmptySearchRecoveryBlockProps) {
  const [query, setQuery] = useState("qantum-grid-v9");

  return (
    <div
      className={`w-full rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500 dark:bg-zinc-900">
        <SearchX className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold">No components matched "{query}"</h3>
      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
        {variant === "Suggested" ? "Try one of the popular slugs below or reset your filters." : "Check spelling or clear filters."}
      </p>

      {variant === "Suggested" && (
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[11px] hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setQuery("")}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset Search
      </button>
    </div>
  );
}
