"use client";

import React, { useState } from "react";
import { Check, Key } from "lucide-react";

export type ApiTokenScopesBlockVariant = "Creator" | "Compact";

export interface ApiTokenScopesBlockProps {
  variant?: ApiTokenScopesBlockVariant;
  className?: string;
}

const SCOPES = ["registry:read", "mcp:discover", "webhooks:write", "billing:read"] as const;

export function ApiTokenScopesBlock({
  variant = "Creator",
  className = "",
}: ApiTokenScopesBlockProps) {
  const [selected, setSelected] = useState<string[]>(["registry:read", "mcp:discover"]);
  const [expiry, setExpiry] = useState("30d");
  const [created, setCreated] = useState(false);

  const toggle = (s: string) => {
    setCreated(false);
    setSelected((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Key className="h-4 w-4 text-emerald-500" />
          Scoped API Token ({variant})
        </span>
        <select
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <option value="7d">7 days</option>
          <option value="30d">30 days</option>
          <option value="90d">90 days</option>
        </select>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {SCOPES.map((s) => {
          const on = selected.includes(s);
          return (
            <button
              key={s}
              type="button"
              onClick={() => toggle(s)}
              className={`flex items-center justify-between rounded-xl border px-3 py-2 font-mono text-[11px] ${
                on
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <span>{s}</span>
              {on && <Check className="h-3.5 w-3.5" />}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setCreated(true)}
        className="mt-4 w-full rounded-xl bg-zinc-900 py-2 font-semibold text-white dark:bg-emerald-500 dark:text-zinc-950"
      >
        {created ? `Token Generated (${selected.length} scopes · ${expiry})` : "Generate Scoped Token"}
      </button>
    </div>
  );
}
