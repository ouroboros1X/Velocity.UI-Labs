"use client";

import React, { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";

export interface AiThinkingAccordionProps {
  className?: string;
}

export function AiThinkingAccordion({ className = "" }: AiThinkingAccordionProps) {
  const [open, setOpen] = useState(true);
  const steps = [
    "Checked existing registry slugs for duplicate behavior",
    "Generated standalone TypeScript module with zero @/ imports",
    "Verified light/dark tokens and keyboard ARIA attributes",
  ];

  return (
    <div className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <span className="inline-flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100">
          <Sparkles className="h-3.5 w-3.5 text-violet-500" />
          Thought for 1.4s · 3 steps
        </span>
        <ChevronDown className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ol className="space-y-1.5 border-t border-zinc-200 px-4 py-3 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          {steps.map((step, idx) => (
            <li key={step} className="flex gap-2">
              <span className="font-mono text-zinc-400">{idx + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
