"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface CollapsePanelItem {
  id: string;
  title: string;
  body: string;
}

export interface CollapseAccordionPanelProps {
  items?: CollapsePanelItem[];
  className?: string;
}

const DEFAULT_PANELS: CollapsePanelItem[] = [
  { id: "tokens", title: "Design Tokens", body: "Semantic CSS variables adapt seamlessly between light and dark themes." },
  { id: "exports", title: "Tree-Shakeable Exports", body: "Import individual subpath modules directly from velocity-ui-labs." },
  { id: "mcp", title: "MCP Discovery", body: "Every component and block shares the same canonical registry index." },
];

export function CollapseAccordionPanel({
  items = DEFAULT_PANELS,
  className = "",
}: CollapseAccordionPanelProps) {
  const [accordion, setAccordion] = useState(true);
  const [openIds, setOpenIds] = useState<string[]>([items[0]?.id ?? ""]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return accordion ? [id] : [...prev, id];
    });
  };

  return (
    <div className={`w-full max-w-sm space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Specifications</span>
        <button
          type="button"
          onClick={() => setAccordion((a) => !a)}
          className="rounded-md border border-zinc-200 px-2 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-800"
        >
          Mode: {accordion ? "Single" : "Multi"}
        </button>
      </div>

      <div className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {items.map((item) => {
          const open = openIds.includes(item.id);
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-left font-medium text-zinc-900 hover:bg-zinc-50 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                <span>{item.title}</span>
                <ChevronDown className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
              {open && <div className="px-3.5 pb-3 text-zinc-500 dark:text-zinc-400">{item.body}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
