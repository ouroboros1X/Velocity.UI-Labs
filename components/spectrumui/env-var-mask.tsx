"use client";

import React, { useState } from "react";
import { Check, Copy, Eye, EyeOff } from "lucide-react";

export interface EnvVarMaskProps {
  className?: string;
}

export function EnvVarMask({ className = "" }: EnvVarMaskProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const secret = "sk_live_98c4f1a0e22b4d91a03f";

  const copyVal = () => {
    navigator.clipboard?.writeText(secret).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`flex w-full max-w-md items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold">STRIPE_SECRET_KEY</span>
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
            Production
          </span>
        </div>
        <div className="mt-1 truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {revealed ? secret : "••••••••••••••••••••••••"}
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setRevealed((r) => !r)}
          aria-label={revealed ? "Hide value" : "Reveal value"}
          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={copyVal}
          aria-label="Copy secret"
          className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
