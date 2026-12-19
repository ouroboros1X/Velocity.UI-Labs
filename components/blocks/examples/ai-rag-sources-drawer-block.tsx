"use client";

import React, { useState } from "react";

const SOURCES = [
  { id: 1, title: "packages/velocity-mcp/src/index.js", score: "0.96", excerpt: "Exposes canonical component search and retrieval tools over stdio MCP." },
  { id: 2, title: "scripts/register-website-component.mjs", score: "0.91", excerpt: "Registers component metadata, docs JSON, and public/r resource payloads." },
  { id: 3, title: "verify.mjs", score: "0.87", excerpt: "Validates registry consistency across components, blocks, shadcn, and Aceternity." },
];

export function AiRagSourcesDrawerBlock({ variant = "Citations" }: { variant?: string }) {
  const [selectedId, setSelectedId] = useState(1);
  const current = SOURCES.find((s) => s.id === selectedId) ?? SOURCES[0];

  return (
    <div className="w-full max-w-xl space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">RAG Answer & Citations ({variant})</span>
        <span className="font-mono text-[10px] text-zinc-500">3 sources retrieved</span>
      </div>

      <p className="rounded-xl bg-zinc-50 p-3.5 leading-relaxed text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
        Every newly registered component updates <code className="font-mono text-indigo-500">registry.json</code> and is automatically discoverable by Velocity MCP clients [1][2].
      </p>

      <div className="flex flex-wrap gap-1.5">
        {SOURCES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
              selectedId === s.id
                ? "border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                : "border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
            }`}
          >
            [{s.id}] {s.title.split("/").pop()} ({s.score})
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
        <div className="font-mono text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">{current.title}</div>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">{current.excerpt}</p>
      </div>
    </div>
  );
}

export function Demo({ variant = "Citations" }: { variant?: string }) {
  return <AiRagSourcesDrawerBlock variant={variant} />;
}

export default Demo;
