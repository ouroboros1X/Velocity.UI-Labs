"use client";

import React, { useState } from "react";

export type FooterChangelogStatusBlockVariant = "Minimal" | "Expanded";

export interface FooterChangelogStatusBlockProps {
  variant?: FooterChangelogStatusBlockVariant;
  className?: string;
}

export function FooterChangelogStatusBlock({
  variant = "Minimal",
  className = "",
}: FooterChangelogStatusBlockProps) {
  const [ack, setAck] = useState(false);

  return (
    <footer
      className={`flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-xs text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setAck((a) => !a)}
          className="rounded-full bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
        >
          {ack ? "v2.21.0 Read ✓" : "New: v2.21.0"}
        </button>
        <span>500+ bespoke components & blocks ({variant})</span>
      </div>
      <div className="flex items-center gap-4">
        <span>Docs</span>
        <span>Registry</span>
        <span>MCP</span>
      </div>
    </footer>
  );
}
