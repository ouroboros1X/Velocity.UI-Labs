"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

export interface TreeSelectNode {
  id: string;
  label: string;
  children?: TreeSelectNode[];
}

export interface TreeSelectDropdownProps {
  nodes?: TreeSelectNode[];
  className?: string;
}

const DEFAULT_NODES: TreeSelectNode[] = [
  {
    id: "primitives",
    label: "Primitives",
    children: [
      { id: "button", label: "Button" },
      { id: "dialog", label: "Dialog" },
    ],
  },
  {
    id: "data",
    label: "Data Visualization",
    children: [
      { id: "sparkline", label: "Sparkline Trend" },
      { id: "heatmap", label: "Heatmap Matrix" },
    ],
  },
];

export function TreeSelectDropdown({ nodes = DEFAULT_NODES, className = "" }: TreeSelectDropdownProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ primitives: true, data: true });
  const [selected, setSelected] = useState("sparkline");
  const [query, setQuery] = useState("");

  const toggle = (id: string) => setExpanded((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className={`w-full max-w-xs space-y-2 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter tree nodes..."
        className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
      />
      <div className="space-y-1">
        {nodes.map((group) => {
          const kids = (group.children ?? []).filter((k) => k.label.toLowerCase().includes(query.toLowerCase()));
          if (query && kids.length === 0 && !group.label.toLowerCase().includes(query.toLowerCase())) return null;
          const open = Boolean(expanded[group.id] || query);
          return (
            <div key={group.id}>
              <button
                type="button"
                onClick={() => toggle(group.id)}
                className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                <span>{group.label}</span>
              </button>
              {open && (
                <div className="ml-4 mt-0.5 space-y-0.5 border-l border-zinc-200 pl-2 dark:border-zinc-800">
                  {kids.map((child) => (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => setSelected(child.id)}
                      className={`block w-full rounded-md px-2 py-1 text-left transition ${
                        selected === child.id
                          ? "bg-indigo-500/10 font-medium text-indigo-600 dark:text-indigo-400"
                          : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                      }`}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
