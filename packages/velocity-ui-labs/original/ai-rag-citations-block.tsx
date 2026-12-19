"use client";

import React, { useState } from "react";
import { BookOpen, Sparkles } from "lucide-react";

export type AiRagCitationsBlockVariant = "Citations" | "Compact";

export interface AiRagCitationsBlockProps {
  variant?: AiRagCitationsBlockVariant;
  className?: string;
}

const SOURCES = [
  { id: 1, doc: "docs/registry/standalone.md", excerpt: "Components avoid @/ imports so they compile cleanly in Vite and Next.js." },
  { id: 2, doc: "docs/mcp/discovery.md", excerpt: "Velocity MCP resolves every component and block from the canonical registry." },
];

export function AiRagCitationsBlock({
  variant = "Citations",
  className = "",
}: AiRagCitationsBlockProps) {
  const [activeId, setActiveId] = useState(1);
  const current = SOURCES.find((s) => s.id === activeId) ?? SOURCES[0];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3 text-sm font-semibold">
        <Sparkles className="h-4 w-4 text-violet-500" />
        <span>Grounded Answer ({variant})</span>
      </div>

      <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
        Every Velocity component ships standalone without path aliases{" "}
        <button
          type="button"
          onClick={() => setActiveId(1)}
          className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-violet-600 dark:text-violet-300"
        >
          [1]
        </button>{" "}
        and is indexed by the canonical MCP server{" "}
        <button
          type="button"
          onClick={() => setActiveId(2)}
          className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-violet-600 dark:text-violet-300"
        >
          [2]
        </button>
        .
      </p>

      <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400">
          <BookOpen className="h-3.5 w-3.5" />
          [{current.id}] {current.doc}
        </div>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{current.excerpt}</p>
      </div>
    </div>
  );
}
