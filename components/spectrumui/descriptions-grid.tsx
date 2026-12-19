"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface DescriptionField {
  label: string;
  value: string;
  copyable?: boolean;
}

export interface DescriptionsGridProps {
  title?: string;
  items?: DescriptionField[];
  className?: string;
}

const DEFAULT_FIELDS: DescriptionField[] = [
  { label: "Deployment ID", value: "dpl_98f2a4c1", copyable: true },
  { label: "Region", value: "iad1 (Virginia)" },
  { label: "Runtime", value: "Node.js 24 LTS" },
  { label: "Status", value: "Ready · 18ms" },
];

export function DescriptionsGrid({
  title = "Deployment Metadata",
  items = DEFAULT_FIELDS,
  className = "",
}: DescriptionsGridProps) {
  const [bordered, setBordered] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (val: string) => {
    navigator.clipboard?.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(null), 1400);
  };

  return (
    <div className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">{title}</span>
        <button
          type="button"
          onClick={() => setBordered((b) => !b)}
          className="rounded-lg border border-zinc-200 px-2 py-0.5 text-[11px] text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
        >
          {bordered ? "Bordered" : "Minimal"}
        </button>
      </div>

      <dl className={`grid grid-cols-1 gap-px sm:grid-cols-2 ${bordered ? "overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800" : "gap-3"}`}>
        {items.map((item) => (
          <div key={item.label} className={bordered ? "bg-white p-3 dark:bg-zinc-950" : ""}>
            <dt className="text-[11px] text-zinc-500 dark:text-zinc-400">{item.label}</dt>
            <dd className="mt-1 flex items-center justify-between gap-2 font-medium text-zinc-900 dark:text-zinc-100">
              <span className="truncate font-mono text-[11px]">{item.value}</span>
              {item.copyable && (
                <button
                  type="button"
                  onClick={() => copy(item.value)}
                  aria-label={`Copy ${item.label}`}
                  className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  {copied === item.value ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
