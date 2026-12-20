"use client";

import React, { useState } from "react";
import { Filter, Plus, Trash2 } from "lucide-react";

export type FeatureFlagTargetingBlockVariant = "Rules" | "Compact";

export interface FeatureFlagTargetingBlockProps {
  variant?: FeatureFlagTargetingBlockVariant;
  className?: string;
}

const INITIAL_RULES = [
  { id: "r1", attr: "plan", op: "equals", value: "enterprise" },
  { id: "r2", attr: "country", op: "in", value: "US, DE, IN" },
];

export function FeatureFlagTargetingBlock({
  variant = "Rules",
  className = "",
}: FeatureFlagTargetingBlockProps) {
  const [rules, setRules] = useState(INITIAL_RULES);
  const [newVal, setNewVal] = useState("");

  const addRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVal.trim()) return;
    setRules((prev) => [...prev, { id: `r-${Date.now()}`, attr: "email", op: "endsWith", value: newVal.trim() }]);
    setNewVal("");
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Filter className="h-4 w-4 text-amber-500" />
          Audience Targeting Rules ({variant})
        </span>
        <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-400">
          {rules.length} active rules
        </span>
      </div>

      <div className="space-y-2">
        {rules.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center gap-2 font-mono">
              <span className="rounded bg-zinc-200 px-1.5 py-0.5 dark:bg-zinc-800">{r.attr}</span>
              <span className="text-zinc-400">{r.op}</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">{r.value}</span>
            </div>
            <button
              type="button"
              onClick={() => setRules((prev) => prev.filter((x) => x.id !== r.id))}
              aria-label="Remove rule"
              className="text-zinc-400 hover:text-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={addRule} className="mt-3 flex gap-2">
        <input
          type="text"
          value={newVal}
          onChange={(e) => setNewVal(e.target.value)}
          placeholder="Add email domain (e.g. @acme.io)"
          className="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 outline-none dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-900 px-3 font-medium text-white dark:bg-amber-500 dark:text-zinc-950"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Rule
        </button>
      </form>
    </div>
  );
}
