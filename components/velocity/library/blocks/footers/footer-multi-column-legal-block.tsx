"use client";

import React, { useState } from "react";

export type FooterMultiColumnLegalBlockVariant = "Columns" | "Compact";

export interface FooterMultiColumnLegalBlockProps {
  variant?: FooterMultiColumnLegalBlockVariant;
  className?: string;
}

const COLS = [
  { title: "Product", items: ["Components", "Blocks", "Registry", "Roadmap"] },
  { title: "Resources", items: ["Docs", "MCP Guide", "CLI", "Status"] },
  { title: "Legal", items: ["Privacy", "Terms", "Security", "DPA"] },
];

export function FooterMultiColumnLegalBlock({
  variant = "Columns",
  className = "",
}: FooterMultiColumnLegalBlockProps) {
  const [currency, setCurrency] = useState("USD");

  return (
    <footer
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-6 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="grid gap-6 sm:grid-cols-4">
        <div>
          <div className="text-sm font-bold">Velocity UI</div>
          <p className="mt-1 text-zinc-500 dark:text-zinc-400">Original React & Tailwind CSS ecosystem ({variant}).</p>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] dark:border-zinc-800 dark:bg-zinc-900"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="INR">INR (₹)</option>
          </select>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <div className="font-semibold">{c.title}</div>
            <ul className="mt-2 space-y-1.5 text-zinc-500 dark:text-zinc-400">
              {c.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
