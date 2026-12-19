"use client";

import React, { useState } from "react";
import { Flag, Globe, SlidersHorizontal, Zap } from "lucide-react";

export type FeatureFlagRolloutBlockVariant = "Production" | "Staging";

export interface FeatureFlagRolloutBlockProps {
  variant?: FeatureFlagRolloutBlockVariant;
  className?: string;
}

interface FlagRule {
  id: string;
  key: string;
  label: string;
  enabled: boolean;
  rollout: number;
  segment: "All Users" | "Beta Cohort" | "Enterprise";
}

const INITIAL_FLAGS: FlagRule[] = [
  { id: "f1", key: "edge_cache_v3", label: "Edge Cache Compression v3", enabled: true, rollout: 80, segment: "All Users" },
  { id: "f2", key: "ai_sql_copilot", label: "AI SQL Query Copilot", enabled: true, rollout: 35, segment: "Beta Cohort" },
  { id: "f3", key: "saml_jit_sync", label: "SAML JIT Group Sync", enabled: false, rollout: 0, segment: "Enterprise" },
  { id: "f4", key: "streaming_ssr", label: "Streaming SSR Suspense", enabled: true, rollout: 100, segment: "All Users" },
];

export function FeatureFlagRolloutBlock({
  variant = "Production",
  className = "",
}: FeatureFlagRolloutBlockProps) {
  const [env, setEnv] = useState<"Production" | "Staging">(variant);
  const [flags, setFlags] = useState<FlagRule[]>(INITIAL_FLAGS);

  const toggleFlag = (id: string) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, enabled: !f.enabled, rollout: !f.enabled && f.rollout === 0 ? 25 : f.rollout }
          : f
      )
    );
  };

  const setRollout = (id: string, rollout: number) => {
    setFlags((prev) =>
      prev.map((f) => (f.id === id ? { ...f, rollout, enabled: rollout > 0 } : f))
    );
  };

  const setSegment = (id: string, segment: FlagRule["segment"]) => {
    setFlags((prev) => prev.map((f) => (f.id === id ? { ...f, segment } : f)));
  };

  const activeCount = flags.filter((f) => f.enabled).length;

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Flag className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Feature Flag Rollout Control</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {activeCount}/{flags.length} flags active in {env}
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
          {(["Production", "Staging"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setEnv(item)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                env === item
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {flags.map((flag) => (
          <div key={flag.id} className="grid gap-3 p-4 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold">{flag.label}</span>
              </div>
              <code className="mt-1 inline-block rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                {flag.key}
              </code>
            </div>

            <div className="sm:col-span-3">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                <Globe className="h-3 w-3" />
                <select
                  value={flag.segment}
                  onChange={(e) => setSegment(flag.id, e.target.value as FlagRule["segment"])}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs text-zinc-800 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <option value="All Users">All Users</option>
                  <option value="Beta Cohort">Beta Cohort</option>
                  <option value="Enterprise">Enterprise</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:col-span-3">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={flag.rollout}
                onChange={(e) => setRollout(flag.id, Number(e.target.value))}
                className="w-full accent-amber-500"
              />
              <span className="w-9 text-right font-mono text-xs tabular-nums">{flag.rollout}%</span>
            </div>

            <div className="flex justify-end sm:col-span-1">
              <button
                type="button"
                aria-label={`Toggle ${flag.key}`}
                aria-pressed={flag.enabled}
                onClick={() => toggleFlag(flag.id)}
                className={`inline-flex h-6 w-11 items-center rounded-full p-0.5 transition ${
                  flag.enabled ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700"
                }`}
              >
                <span
                  className={`h-5 w-5 rounded-full bg-white shadow transition ${
                    flag.enabled ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-amber-500" />
          Edge config propagates globally in ~150ms
        </span>
        <span>Environment: {env}</span>
      </div>
    </div>
  );
}
