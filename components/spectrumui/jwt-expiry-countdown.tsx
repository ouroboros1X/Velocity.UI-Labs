"use client";

import React, { useEffect, useState } from "react";
import { KeyRound, RefreshCw } from "lucide-react";

export interface JwtExpiryCountdownProps {
  className?: string;
}

export function JwtExpiryCountdown({ className = "" }: JwtExpiryCountdownProps) {
  const [ttl, setTtl] = useState(540);

  useEffect(() => {
    if (ttl <= 0) return;
    const id = setInterval(() => setTtl((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [ttl]);

  const mins = Math.floor(ttl / 60);
  const secs = ttl % 60;

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <KeyRound className="h-3.5 w-3.5 text-emerald-500" />
      <span>
        JWT TTL:{" "}
        <strong className="font-mono tabular-nums">
          {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
        </strong>
      </span>
      <button
        type="button"
        onClick={() => setTtl(900)}
        className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-2 py-1 text-[11px] font-medium hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
      >
        <RefreshCw className="h-3 w-3" />
        Refresh
      </button>
    </div>
  );
}
