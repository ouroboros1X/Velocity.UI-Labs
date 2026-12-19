"use client";

import React, { useState } from "react";
import { Check, Copy, Layers } from "lucide-react";

export interface CssShadowGeneratorProps {
  className?: string;
}

export function CssShadowGenerator({ className = "" }: CssShadowGeneratorProps) {
  const [y, setY] = useState(12);
  const [blur, setBlur] = useState(28);
  const [copied, setCopied] = useState(false);

  const shadow = `0px ${y}px ${blur}px -6px rgba(15, 23, 42, 0.28)`;

  const copyRule = () => {
    navigator.clipboard?.writeText(`box-shadow: ${shadow};`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Layers className="h-4 w-4 text-violet-500" />
          Box Shadow Builder
        </span>
        <button
          type="button"
          onClick={copyRule}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] dark:border-zinc-800"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="flex h-20 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900">
        <div
          className="h-10 w-32 rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800"
          style={{ boxShadow: shadow }}
        />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="text-[11px] text-zinc-500">Y Offset ({y}px)</span>
          <input
            type="range"
            min={0}
            max={32}
            value={y}
            onChange={(e) => setY(Number(e.target.value))}
            className="mt-1 w-full accent-violet-500"
          />
        </label>
        <label className="block">
          <span className="text-[11px] text-zinc-500">Blur ({blur}px)</span>
          <input
            type="range"
            min={0}
            max={60}
            value={blur}
            onChange={(e) => setBlur(Number(e.target.value))}
            className="mt-1 w-full accent-violet-500"
          />
        </label>
      </div>
    </div>
  );
}
