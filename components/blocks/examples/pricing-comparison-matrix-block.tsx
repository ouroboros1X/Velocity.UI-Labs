"use client";

import React, { useState } from "react";
import { Check, Minus } from "lucide-react";

const MATRIX = [
  { group: "Core", feature: "Standalone TSX modules", starter: true, growth: true, scale: true },
  { group: "Core", feature: "Dark mode & Tailwind v4 tokens", starter: true, growth: true, scale: true },
  { group: "Automation", feature: "Velocity MCP server sync", starter: false, growth: true, scale: true },
  { group: "Governance", feature: "Custom provenance & SLA", starter: false, growth: false, scale: true },
];

export function PricingComparisonMatrixBlock({ variant = "Matrix" }: { variant?: string }) {
  const [group, setGroup] = useState<"All" | "Core" | "Automation" | "Governance">("All");
  const rows = group === "All" ? MATRIX : MATRIX.filter((r) => r.group === group);

  const Cell = ({ ok }: { ok: boolean }) =>
    ok ? <Check className="mx-auto h-4 w-4 text-emerald-500" /> : <Minus className="mx-auto h-4 w-4 text-zinc-300 dark:text-zinc-700" />;

  return (
    <div className="w-full max-w-xl space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Plan Comparison ({variant})</span>
        <div className="flex gap-1">
          {(["All", "Core", "Automation", "Governance"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              className={`rounded-lg px-2 py-1 text-[11px] ${
                group === g ? "bg-zinc-900 text-white dark:bg-indigo-500" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-zinc-200 text-[11px] text-zinc-500 dark:border-zinc-800">
            <th className="py-2 font-medium">Capability</th>
            <th className="py-2 text-center font-medium">Starter</th>
            <th className="py-2 text-center font-medium">Growth</th>
            <th className="py-2 text-center font-medium">Scale</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {rows.map((r) => (
            <tr key={r.feature}>
              <td className="py-2.5 text-zinc-800 dark:text-zinc-200">{r.feature}</td>
              <td className="py-2.5"><Cell ok={r.starter} /></td>
              <td className="py-2.5"><Cell ok={r.growth} /></td>
              <td className="py-2.5"><Cell ok={r.scale} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Demo({ variant = "Matrix" }: { variant?: string }) {
  return <PricingComparisonMatrixBlock variant={variant} />;
}

export default Demo;
