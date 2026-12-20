"use client";

import React, { useState } from "react";
import { AlertCircle, ChevronDown, RotateCcw } from "lucide-react";

export type ErrorBoundaryRecoveryBlockVariant = "Detailed" | "Compact";

export interface ErrorBoundaryRecoveryBlockProps {
  variant?: ErrorBoundaryRecoveryBlockVariant;
  className?: string;
}

export function ErrorBoundaryRecoveryBlock({
  variant = "Detailed",
  className = "",
}: ErrorBoundaryRecoveryBlockProps) {
  const [showTrace, setShowTrace] = useState(false);
  const [retried, setRetried] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-rose-500/30 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500">
            <AlertCircle className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Something went wrong ({variant})</h3>
            <p className="text-zinc-500 dark:text-zinc-400">
              Failed to hydrate telemetry widget. Your local edits are safe.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setRetried(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {retried ? "Recovered!" : "Retry Render"}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setShowTrace((s) => !s)}
        className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
      >
        <ChevronDown className={`h-3.5 w-3.5 transition ${showTrace ? "rotate-180" : ""}`} />
        {showTrace ? "Hide Stack Trace" : "Inspect Diagnostics"}
      </button>

      {showTrace && (
        <pre className="mt-2 overflow-x-auto rounded-xl bg-zinc-950 p-3 font-mono text-[11px] text-rose-300">
          {"TypeError: Cannot read properties of undefined (reading 'p95Ms')\n  at LatencyCard (components/latency-card.tsx:42:18)"}
        </pre>
      )}
    </div>
  );
}
