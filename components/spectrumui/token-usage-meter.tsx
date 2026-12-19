"use client";

import React, { useMemo, useState } from "react";
import { Cpu } from "lucide-react";

export interface TokenUsageMeterProps {
  className?: string;
}

const MODELS = [
  { id: "flash", name: "Velocity-Flash", maxTokens: 128000, ratePer1k: 0.0005 },
  { id: "pro", name: "Velocity-Pro", maxTokens: 200000, ratePer1k: 0.003 },
  { id: "mini", name: "Velocity-Mini", maxTokens: 64000, ratePer1k: 0.0002 },
];

export function TokenUsageMeter({ className = "" }: TokenUsageMeterProps) {
  const [modelId, setModelId] = useState("flash");
  const [inputTokens, setInputTokens] = useState(42000);
  const [outputTokens, setOutputTokens] = useState(8400);

  const model = MODELS.find((m) => m.id === modelId) ?? MODELS[0];

  const stats = useMemo(() => {
    const total = inputTokens + outputTokens;
    const pct = Math.min(100, Math.round((total / model.maxTokens) * 100));
    const cost = ((total / 1000) * model.ratePer1k).toFixed(4);
    return { total, pct, cost };
  }, [inputTokens, outputTokens, model]);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-semibold">Context Token Meter</div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {stats.total.toLocaleString()} / {model.maxTokens.toLocaleString()} tokens
            </div>
          </div>
        </div>
        <select
          value={modelId}
          onChange={(e) => setModelId(e.target.value)}
          className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs outline-none dark:border-zinc-800 dark:bg-zinc-900"
        >
          {MODELS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className={`h-full rounded-full transition-all ${
            stats.pct > 85 ? "bg-rose-500" : stats.pct > 60 ? "bg-amber-500" : "bg-violet-500"
          }`}
          style={{ width: `${stats.pct}%` }}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
        <label className="block">
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Input ({inputTokens.toLocaleString()})
          </span>
          <input
            type="range"
            min={2000}
            max={120000}
            step={2000}
            value={inputTokens}
            onChange={(e) => setInputTokens(Number(e.target.value))}
            className="mt-1 w-full accent-violet-500"
          />
        </label>
        <label className="block">
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
            Output ({outputTokens.toLocaleString()})
          </span>
          <input
            type="range"
            min={500}
            max={32000}
            step={500}
            value={outputTokens}
            onChange={(e) => setOutputTokens(Number(e.target.value))}
            className="mt-1 w-full accent-violet-500"
          />
        </label>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-zinc-200 pt-2.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <span>Window usage: {stats.pct}%</span>
        <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
          Est. ${stats.cost}
        </span>
      </div>
    </div>
  );
}
