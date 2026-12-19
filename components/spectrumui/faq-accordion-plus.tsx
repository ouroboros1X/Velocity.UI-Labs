"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface FaqAccordionPlusProps {
  className?: string;
}

const FAQS = [
  { q: "Are components copy-paste ready?", a: "Yes. Every component is self-contained TypeScript with Tailwind v4 classes." },
  { q: "Does it support React 19 and Next.js 16?", a: "Yes. Tested with Next.js 16, React 19, and strict tsc --noEmit." },
  { q: "How does Velocity MCP stay in sync?", a: "The MCP server reads directly from the canonical registry index." },
];

export function FaqAccordionPlus({ className = "" }: FaqAccordionPlusProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className={`w-full max-w-md divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white px-4 text-xs shadow-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      {FAQS.map((item, idx) => {
        const open = openIdx === idx;
        return (
          <div key={item.q} className="py-3">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? null : idx)}
              className="flex w-full items-center justify-between gap-3 text-left font-semibold text-zinc-900 dark:text-zinc-100"
            >
              <span>{item.q}</span>
              {open ? <Minus className="h-3.5 w-3.5 shrink-0 text-indigo-500" /> : <Plus className="h-3.5 w-3.5 shrink-0 text-zinc-400" />}
            </button>
            {open && <p className="mt-2 leading-relaxed text-zinc-500 dark:text-zinc-400">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
