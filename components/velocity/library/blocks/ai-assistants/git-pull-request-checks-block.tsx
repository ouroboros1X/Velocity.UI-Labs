"use client";

import React, { useState } from "react";
import { CheckCircle2, GitPullRequest, RotateCw } from "lucide-react";

export type GitPullRequestChecksBlockVariant = "Checks" | "Compact";

export interface GitPullRequestChecksBlockProps {
  variant?: GitPullRequestChecksBlockVariant;
  className?: string;
}

const CHECKS = [
  { name: "tsc --noEmit", duration: "4.1s" },
  { name: "verify.mjs", duration: "1.8s" },
  { name: "mcp:smoke", duration: "0.9s" },
  { name: "docs:check-examples", duration: "2.3s" },
];

export function GitPullRequestChecksBlock({
  variant = "Checks",
  className = "",
}: GitPullRequestChecksBlockProps) {
  const [runs, setRuns] = useState(1);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <GitPullRequest className="h-4 w-4 text-emerald-500" />
          PR #248 Checks ({variant})
        </span>
        <button
          type="button"
          onClick={() => setRuns((r) => r + 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          <RotateCw className="h-3 w-3" />
          Re-run #{runs}
        </button>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {CHECKS.map((c) => (
          <div key={c.name} className="flex items-center justify-between py-2">
            <span className="inline-flex items-center gap-2 font-mono">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              {c.name}
            </span>
            <span className="font-mono text-zinc-500">{c.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
