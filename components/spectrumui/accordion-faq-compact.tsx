"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionFaqCompactProps {
  className?: string;
}

const ITEMS = [
  { q: "Are components tree-shakeable?", a: "Yes, each component is exported standalone with zero @/ path aliases." },
  { q: "Does it support Tailwind v4?", a: "All utilities and dark-mode variants work natively in Tailwind v3 and v4." },
];

export function AccordionFaqCompact({ className = "" }: AccordionFaqCompactProps) {
  const [open, setOpen] = useState(0);

  return (
    <div
      className={`w-full max-w-md divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white text-xs text-zinc-900 shadow-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      {ITEMS.map((item, idx) => (
        <div key={item.q}>
          <button
            type="button"
            onClick={() => setOpen(open === idx ? -1 : idx)}
            className="flex w-full items-center justify-between px-4 py-3 text-left font-semibold"
          >
            <span>{item.q}</span>
            <ChevronDown className={`h-4 w-4 transition ${open === idx ? "rotate-180" : ""}`} />
          </button>
          {open === idx && (
            <div className="px-4 pb-3 text-zinc-500 dark:text-zinc-400">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
