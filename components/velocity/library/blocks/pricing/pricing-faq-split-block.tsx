"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export type PricingFaqSplitBlockVariant = "Split" | "Compact";

export interface PricingFaqSplitBlockProps {
  variant?: PricingFaqSplitBlockVariant;
  className?: string;
}

const ITEMS = [
  { q: "Can I cancel anytime?", a: "Yes, cancel from workspace billing with zero lock-in." },
  { q: "Are updates included?", a: "All new components, blocks, and MCP updates are included." },
];

export function PricingFaqSplitBlock({
  variant = "Split",
  className = "",
}: PricingFaqSplitBlockProps) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div
      className={`grid w-full gap-4 rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm md:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900">
        <div className="text-[11px] font-semibold uppercase text-indigo-500">Pro Plan · {variant}</div>
        <div className="mt-1 text-2xl font-bold">$24/mo</div>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">
          Full registry access, 10 team seats, and SOC2 audit exports.
        </p>
      </div>

      <div className="space-y-2">
        {ITEMS.map((item, idx) => (
          <div key={item.q} className="rounded-xl border border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left font-semibold"
            >
              <span>{item.q}</span>
              <ChevronDown className={`h-4 w-4 transition ${openIdx === idx ? "rotate-180" : ""}`} />
            </button>
            {openIdx === idx && (
              <div className="border-t border-zinc-200 px-3.5 py-2.5 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
