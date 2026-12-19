"use client";

import React, { useMemo, useState } from "react";
import { Check, Minus } from "lucide-react";

export type FeatureComparisonMatrixBlockVariant = "All" | "Security";

export interface FeatureComparisonMatrixBlockProps {
  variant?: FeatureComparisonMatrixBlockVariant;
  className?: string;
}

const CAPABILITIES = [
  { group: "Security", name: "SAML 2.0 & OIDC SSO", starter: false, growth: false, scale: true },
  { group: "Security", name: "Audit Log Retention", starter: "7 days", growth: "90 days", scale: "365 days" },
  { group: "Analytics", name: "Live Telemetry Stream", starter: true, growth: true, scale: true },
  { group: "Support", name: "Dedicated Slack Channel", starter: false, growth: true, scale: true },
];

export function FeatureComparisonMatrixBlock({
  variant = "All",
  className = "",
}: FeatureComparisonMatrixBlockProps) {
  const [group, setGroup] = useState<string>(variant);

  const visible = useMemo(
    () => (group === "All" ? CAPABILITIES : CAPABILITIES.filter((c) => c.group === group)),
    [group]
  );

  const renderCell = (val: boolean | string) => {
    if (typeof val === "string") return <span className="font-medium">{val}</span>;
    return val ? (
      <Check className="mx-auto h-4 w-4 text-emerald-500" />
    ) : (
      <Minus className="mx-auto h-4 w-4 text-zinc-400" />
    );
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <h3 className="text-sm font-semibold">Capability Matrix</h3>
        <div className="flex gap-1">
          {["All", "Security", "Analytics", "Support"].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                group === g
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-zinc-200 text-zinc-500 dark:border-zinc-800">
            <th className="py-2 font-medium">Feature</th>
            <th className="py-2 text-center font-medium">Starter</th>
            <th className="py-2 text-center font-medium">Growth</th>
            <th className="py-2 text-center font-medium">Scale</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {visible.map((row) => (
            <tr key={row.name}>
              <td className="py-2.5 font-medium">{row.name}</td>
              <td className="py-2.5 text-center">{renderCell(row.starter)}</td>
              <td className="py-2.5 text-center">{renderCell(row.growth)}</td>
              <td className="py-2.5 text-center">{renderCell(row.scale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
