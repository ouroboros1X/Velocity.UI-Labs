"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

export interface CascaderNode {
  value: string;
  label: string;
  children?: CascaderNode[];
}

export interface CascaderSelectProps {
  options?: CascaderNode[];
  className?: string;
}

const DEFAULT_TREE: CascaderNode[] = [
  {
    value: "us",
    label: "North America",
    children: [
      {
        value: "us-west",
        label: "US West",
        children: [
          { value: "sfo1", label: "San Francisco (sfo1)" },
          { value: "pdx1", label: "Portland (pdx1)" },
        ],
      },
      {
        value: "us-east",
        label: "US East",
        children: [
          { value: "iad1", label: "Virginia (iad1)" },
          { value: "ewr1", label: "Newark (ewr1)" },
        ],
      },
    ],
  },
  {
    value: "eu",
    label: "Europe",
    children: [
      {
        value: "eu-central",
        label: "Central Europe",
        children: [
          { value: "fra1", label: "Frankfurt (fra1)" },
          { value: "ams1", label: "Amsterdam (ams1)" },
        ],
      },
    ],
  },
];

export function CascaderSelect({ options = DEFAULT_TREE, className = "" }: CascaderSelectProps) {
  const [path, setPath] = useState<CascaderNode[]>([options[0], options[0].children![0], options[0].children![0].children![0]]);
  const [open, setOpen] = useState(true);

  const columns: CascaderNode[][] = [options];
  for (let i = 0; i < path.length; i++) {
    const kids = path[i]?.children;
    if (kids && kids.length > 0) columns.push(kids);
  }

  const pick = (level: number, node: CascaderNode) => {
    const next = [...path.slice(0, level), node];
    setPath(next);
    if (!node.children || node.children.length === 0) setOpen(false);
  };

  return (
    <div className={`w-full max-w-md space-y-2 text-xs ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-left font-medium text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
      >
        <span className="truncate">{path.map((n) => n.label).join(" / ")}</span>
        <span className="ml-2 text-[10px] text-zinc-400">{open ? "Close" : "Select"}</span>
      </button>

      {open && (
        <div className="grid grid-cols-3 divide-x divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-md dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950">
          {columns.map((col, lvl) => (
            <div key={lvl} className="max-h-40 space-y-0.5 overflow-y-auto p-1.5">
              {col.map((node) => {
                const selected = path[lvl]?.value === node.value;
                return (
                  <button
                    key={node.value}
                    type="button"
                    onClick={() => pick(lvl, node)}
                    className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left transition ${
                      selected
                        ? "bg-indigo-500/10 font-semibold text-indigo-600 dark:text-indigo-400"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <span className="truncate">{node.label}</span>
                    {node.children && <ChevronRight className="h-3 w-3 shrink-0 opacity-60" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
