"use client";

import React, { useState } from "react";
import { CheckCircle2, Globe, RefreshCw } from "lucide-react";

export interface DnsPropagationBadgeProps {
  className?: string;
}

const RESOLVERS = [
  { name: "Cloudflare", ip: "1.1.1.1", synced: true },
  { name: "Google", ip: "8.8.8.8", synced: true },
  { name: "Quad9", ip: "9.9.9.9", synced: true },
  { name: "OpenDNS", ip: "208.67.222.222", synced: false },
];

export function DnsPropagationBadge({ className = "" }: DnsPropagationBadgeProps) {
  const [rows, setRows] = useState(RESOLVERS);

  const recheck = () => {
    setRows((prev) => prev.map((r) => ({ ...r, synced: true })));
  };

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Globe className="h-4 w-4 text-emerald-500" />
          <span>DNS Propagation</span>
        </div>
        <button
          type="button"
          onClick={recheck}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          <RefreshCw className="h-3 w-3" />
          Check
        </button>
      </div>

      <div className="space-y-1.5">
        {rows.map((r) => (
          <div
            key={r.name}
            className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-1.5 text-xs dark:bg-zinc-900"
          >
            <span>
              {r.name} <span className="font-mono text-[10px] text-zinc-400">({r.ip})</span>
            </span>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                r.synced ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500"
              }`}
            >
              <CheckCircle2 className="h-3 w-3" />
              {r.synced ? "Propagated" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
