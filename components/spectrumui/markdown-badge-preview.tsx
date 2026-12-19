"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface MarkdownBadgePreviewProps {
  className?: string;
}

const BADGES = [
  { label: "build", value: "passing", color: "bg-emerald-600" },
  { label: "coverage", value: "98%", color: "bg-sky-600" },
  { label: "license", value: "MIT", color: "bg-violet-600" },
] as const;

export function MarkdownBadgePreview({ className = "" }: MarkdownBadgePreviewProps) {
  const [idx, setIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const b = BADGES[idx];

  const md = `![${b.label}](https://img.shields.io/badge/${b.label}-${b.value}-brightgreen)`;

  const copyMd = () => {
    navigator.clipboard?.writeText(md).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="inline-flex overflow-hidden rounded-md font-mono text-[11px] text-white">
          <span className="bg-zinc-800 px-2 py-0.5">{b.label}</span>
          <span className={`${b.color} px-2 py-0.5 font-semibold`}>{b.value}</span>
        </div>

        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % BADGES.length)}
            className="rounded-md border border-zinc-200 px-2 py-1 text-[11px] dark:border-zinc-800"
          >
            Cycle
          </button>
          <button
            type="button"
            onClick={copyMd}
            className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-2 py-1 text-[11px] text-white dark:bg-zinc-100 dark:text-zinc-950"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            MD
          </button>
        </div>
      </div>

      <code className="block truncate rounded-lg bg-zinc-100 px-2.5 py-1.5 font-mono text-[10px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
        {md}
      </code>
    </div>
  );
}
