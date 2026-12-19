"use client";

import React, { useState } from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";

export interface WebhookSignatureBadgeProps {
  className?: string;
}

export function WebhookSignatureBadge({ className = "" }: WebhookSignatureBadgeProps) {
  const [valid, setValid] = useState(true);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3.5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold">
          {valid ? (
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          ) : (
            <ShieldAlert className="h-4 w-4 text-rose-500" />
          )}
          <span>HMAC-SHA256 Signature</span>
        </div>

        <button
          type="button"
          onClick={() => setValid((v) => !v)}
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
            valid
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
          }`}
        >
          {valid ? "Verified" : "Skew Expired"}
        </button>
      </div>

      <div className="mt-2.5 rounded-xl bg-zinc-50 px-3 py-2 font-mono text-[11px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
        t=1734521004,v1={valid ? "9a8f4c12e0b88f1d..." : "0000invalid7e1a..."}
      </div>
    </div>
  );
}
