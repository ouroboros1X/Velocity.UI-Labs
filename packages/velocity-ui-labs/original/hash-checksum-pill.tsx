"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";

export interface HashChecksumPillProps {
  className?: string;
}

export function HashChecksumPill({ className = "" }: HashChecksumPillProps) {
  const expected = "e3b0c44298fc1c149afbf4c8996fb924";
  const [candidate, setCandidate] = useState(expected);
  const matches = candidate.trim().toLowerCase() === expected;

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-2.5">
        <span className="font-semibold">SHA-256 Checksum Verifier</span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
            matches
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
          }`}
        >
          {matches ? <CheckCircle2 className="h-3 w-3" /> : <ShieldAlert className="h-3 w-3" />}
          {matches ? "Match" : "Mismatch"}
        </span>
      </div>
      <input
        type="text"
        value={candidate}
        onChange={(e) => setCandidate(e.target.value)}
        className="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 font-mono text-[11px] outline-none dark:border-zinc-800 dark:bg-zinc-900"
      />
    </div>
  );
}
