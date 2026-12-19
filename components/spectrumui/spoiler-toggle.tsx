"use client";

import React, { useState } from "react";

export interface SpoilerToggleProps {
  maxHeight?: number;
  showLabel?: string;
  hideLabel?: string;
  children?: React.ReactNode;
  className?: string;
}

export function SpoilerToggle({
  maxHeight = 76,
  showLabel = "Show more",
  hideLabel = "Hide",
  children,
  className = "",
}: SpoilerToggleProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div
        className="relative overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{ maxHeight: expanded ? 420 : maxHeight }}
      >
        <div className="space-y-2 leading-relaxed text-zinc-700 dark:text-zinc-300">
          {children ?? (
            <>
              <p>
                Velocity UI components are authored as standalone, zero-dependency TypeScript modules with full light and dark mode tokens, keyboard accessibility, and responsive behavior built in.
              </p>
              <p>
                Each component ships both via the copy-ready registry and the installable npm package, while staying synchronized with the canonical Velocity MCP server so AI assistants can discover and compose them accurately.
              </p>
            </>
          )}
        </div>
        {!expanded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent dark:from-zinc-950"
          />
        )}
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((e) => !e)}
        className="mt-2.5 text-[11px] font-semibold text-indigo-600 hover:text-indigo-500 focus:outline-none dark:text-indigo-400"
      >
        {expanded ? hideLabel : showLabel}
      </button>
    </div>
  );
}
