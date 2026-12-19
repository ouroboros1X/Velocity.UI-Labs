"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export interface CopyCommandBarProps {
  className?: string;
}

const MANAGERS = {
  npm: "npx velocity-ui add cron-schedule-builder",
  pnpm: "pnpm dlx velocity-ui add cron-schedule-builder",
  yarn: "yarn dlx velocity-ui add cron-schedule-builder",
  bun: "bunx velocity-ui add cron-schedule-builder",
} as const;

type Manager = keyof typeof MANAGERS;

export function CopyCommandBar({ className = "" }: CopyCommandBarProps) {
  const [pm, setPm] = useState<Manager>("npm");
  const [copied, setCopied] = useState(false);

  const cmd = MANAGERS[pm];

  const copyCmd = () => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-zinc-100 shadow-sm dark:border-zinc-800 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
        <div className="flex items-center gap-1">
          <Terminal className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
          {(Object.keys(MANAGERS) as Manager[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setPm(m)}
              className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                pm === m ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copyCmd}
          className="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-1 text-[11px] text-zinc-200 hover:bg-zinc-700"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="px-3.5 py-2.5 font-mono text-xs text-emerald-300">$ {cmd}</div>
    </div>
  );
}
