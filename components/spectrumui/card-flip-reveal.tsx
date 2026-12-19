"use client";

import React, { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";

export interface CardFlipRevealProps {
  className?: string;
}

export function CardFlipReveal({ className = "" }: CardFlipRevealProps) {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const code = "VELOCITY-PRO-25";

  const copyCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-900 to-indigo-950 p-4 text-left text-white shadow-md transition hover:scale-[1.01] dark:border-zinc-800 ${className}`}
    >
      {!flipped ? (
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-indigo-300">Member Perk</div>
            <div className="mt-1 text-sm font-semibold">25% Off Annual Team</div>
            <div className="mt-1 text-[11px] text-zinc-300">Click card to reveal code</div>
          </div>
          <Gift className="h-6 w-6 text-indigo-300" />
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] text-emerald-300">Redemption Code</div>
            <div className="mt-1 font-mono text-sm font-bold tracking-wide">{code}</div>
          </div>
          <span
            onClick={copyCode}
            className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-medium hover:bg-white/25"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </span>
        </div>
      )}
    </button>
  );
}
