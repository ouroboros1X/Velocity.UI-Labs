"use client";

import React, { useState } from "react";
import { BarChart3 } from "lucide-react";

export type LlmEvalBenchmarkBlockVariant = "Accuracy" | "Latency";

export interface LlmEvalBenchmarkBlockProps {
  variant?: LlmEvalBenchmarkBlockVariant;
  className?: string;
}

const MODELS = [
  { name: "Velocity-Pro", accuracy: 94, latencyMs: 620 },
  { name: "Velocity-Flash", accuracy: 89, latencyMs: 210 },
  { name: "Velocity-Mini", accuracy: 82, latencyMs: 115 },
];

export function LlmEvalBenchmarkBlock({
  variant = "Accuracy",
  className = "",
}: LlmEvalBenchmarkBlockProps) {
  const [metric, setMetric] = useState<"Accuracy" | "Latency">(variant);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <BarChart3 className="h-4 w-4 text-violet-500" />
          LLM Eval Benchmark
        </span>
        <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
          {(["Accuracy", "Latency"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMetric(m)}
              className={`rounded px-2.5 py-1 text-[11px] font-medium ${
                metric === m
                  ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {MODELS.map((m) => {
          const pct = metric === "Accuracy" ? m.accuracy : Math.round((m.latencyMs / 700) * 100);
          return (
            <div key={m.name}>
              <div className="flex justify-between">
                <span className="font-semibold">{m.name}</span>
                <span className="font-mono">{metric === "Accuracy" ? `${m.accuracy}%` : `${m.latencyMs}ms`}</span>
              </div>
              <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div className="h-full rounded-full bg-violet-500" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
