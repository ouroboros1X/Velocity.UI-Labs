"use client";

import React, { useState } from "react";

export interface AnchorSection {
  id: string;
  label: string;
  depth?: number;
}

export interface AnchorTocProps {
  sections?: AnchorSection[];
  className?: string;
}

const DEFAULT_SECTIONS: AnchorSection[] = [
  { id: "overview", label: "Overview", depth: 0 },
  { id: "install", label: "Installation", depth: 0 },
  { id: "cli", label: "CLI Setup", depth: 1 },
  { id: "mcp", label: "MCP Integration", depth: 1 },
  { id: "api", label: "API Reference", depth: 0 },
];

export function AnchorToc({ sections = DEFAULT_SECTIONS, className = "" }: AnchorTocProps) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  return (
    <nav aria-label="On this page" className={`w-56 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">On this page</div>
      <ul className="space-y-1 border-l border-zinc-200 dark:border-zinc-800">
        {sections.map((s) => {
          const isCurrent = active === s.id;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setActive(s.id)}
                style={{ paddingLeft: `${12 + (s.depth ?? 0) * 12}px` }}
                className={`-ml-px block w-full border-l-2 py-1 text-left transition ${
                  isCurrent
                    ? "border-indigo-500 font-semibold text-indigo-600 dark:text-indigo-400"
                    : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {s.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
