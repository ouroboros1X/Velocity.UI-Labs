"use client";

import React, { useState } from "react";
import { Hash } from "lucide-react";

export type SlackIntegrationMapperBlockVariant = "Channels" | "Compact";

export interface SlackIntegrationMapperBlockProps {
  variant?: SlackIntegrationMapperBlockVariant;
  className?: string;
}

const ROUTES = [
  { id: "r1", event: "Production Deploy", channel: "#deployments", enabled: true },
  { id: "r2", event: "5xx Error Spike", channel: "#eng-alerts", enabled: true },
  { id: "r3", event: "Invoice Paid", channel: "#billing-ops", enabled: false },
];

export function SlackIntegrationMapperBlock({
  variant = "Channels",
  className = "",
}: SlackIntegrationMapperBlockProps) {
  const [rows, setRows] = useState(ROUTES);

  const toggle = (id: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <Hash className="h-4 w-4 text-fuchsia-500" />
        <span>Slack Event Routing ({variant})</span>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center justify-between py-2.5">
            <div>
              <div className="font-semibold">{r.event}</div>
              <div className="font-mono text-[11px] text-zinc-500">{r.channel}</div>
            </div>
            <button
              type="button"
              onClick={() => toggle(r.id)}
              aria-pressed={r.enabled}
              className={`h-5 w-9 rounded-full p-0.5 transition ${
                r.enabled ? "bg-emerald-500" : "bg-zinc-300 dark:bg-zinc-700"
              }`}
            >
              <span
                className={`block h-4 w-4 rounded-full bg-white transition ${
                  r.enabled ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
