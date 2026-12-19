"use client";

import React, { useState } from "react";

export interface CodeDiffInlineProps {
  className?: string;
}

const LINES = [
  { n: 12, type: "ctx", text: "export function useRegistry() {" },
  { n: 13, type: "del", text: "  return fetch('/api/legacy-items')" },
  { n: 14, type: "add", text: "  return fetch('/r/registry.json')" },
  { n: 15, type: "ctx", text: "}" },
];

export function CodeDiffInline({ className = "" }: CodeDiffInlineProps) {
  const [onlyChanges, setOnlyChanges] = useState(false);
  const visible = onlyChanges ? LINES.filter((l) => l.type !== "ctx") : LINES;

  return (
    <div className={`w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-xs text-zinc-100 shadow-sm dark:border-zinc-800 ${className}`}>
      <div className="flex items-center justify-between border-b border-zinc-800 px-3.5 py-2">
        <span className="font-mono text-[11px] text-zinc-400">registry-hook.ts</span>
        <button
          type="button"
          onClick={() => setOnlyChanges((o) => !o)}
          className="rounded border border-zinc-800 px-2 py-0.5 text-[10px] text-zinc-300 hover:bg-zinc-900"
        >
          {onlyChanges ? "Show context" : "Only diff"}
        </button>
      </div>
      <div className="py-1 font-mono text-[11px]">
        {visible.map((line) => (
          <div
            key={`${line.n}-${line.type}`}
            className={`flex gap-3 px-3.5 py-1 ${
              line.type === "add"
                ? "bg-emerald-500/15 text-emerald-300"
                : line.type === "del"
                  ? "bg-rose-500/15 text-rose-300"
                  : "text-zinc-400"
            }`}
          >
            <span className="w-4 select-none text-zinc-600">{line.n}</span>
            <span className="w-2 select-none">{line.type === "add" ? "+" : line.type === "del" ? "-" : " "}</span>
            <span className="truncate">{line.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
