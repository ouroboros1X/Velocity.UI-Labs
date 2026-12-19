"use client";

import React, { useState } from "react";
import { Check, Compass, Copy } from "lucide-react";

export interface GradientAngleDialProps {
  className?: string;
}

export function GradientAngleDial({ className = "" }: GradientAngleDialProps) {
  const [angle, setAngle] = useState(135);
  const [from, setFrom] = useState("#6366f1");
  const [to, setTo] = useState("#06b6d4");
  const [copied, setCopied] = useState(false);

  const cssValue = `linear-gradient(${angle}deg, ${from}, ${to})`;

  const copyCss = () => {
    navigator.clipboard?.writeText(`background: ${cssValue};`).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Compass className="h-4 w-4 text-cyan-500" />
          <span>Gradient Angle</span>
        </div>
        <span className="font-mono text-xs font-semibold">{angle}°</span>
      </div>

      <div
        className="h-20 w-full rounded-xl border border-black/10 shadow-inner"
        style={{ background: cssValue }}
      />

      <input
        type="range"
        min={0}
        max={360}
        step={15}
        value={angle}
        onChange={(e) => setAngle(Number(e.target.value))}
        className="mt-3 w-full accent-cyan-500"
      />

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            aria-label="Start color"
            className="h-7 w-7 cursor-pointer rounded border border-zinc-200 dark:border-zinc-700"
          />
          <input
            type="color"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            aria-label="End color"
            className="h-7 w-7 cursor-pointer rounded border border-zinc-200 dark:border-zinc-700"
          />
        </div>
        <button
          type="button"
          onClick={copyCss}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied CSS" : "Copy CSS"}
        </button>
      </div>
    </div>
  );
}
