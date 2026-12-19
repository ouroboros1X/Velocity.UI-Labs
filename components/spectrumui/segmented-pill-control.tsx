"use client";

import React, { useState } from "react";
import { Code2, Eye, Layers } from "lucide-react";

export interface SegmentedPillControlProps {
  className?: string;
}

const ITEMS = [
  { id: "preview", label: "Preview", icon: Eye },
  { id: "code", label: "Code", icon: Code2 },
  { id: "tokens", label: "Tokens", icon: Layers },
] as const;

export function SegmentedPillControl({ className = "" }: SegmentedPillControlProps) {
  const [active, setActive] = useState<string>("preview");

  return (
    <div
      role="tablist"
      className={`inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 p-1 text-xs dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const selected = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => setActive(item.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition ${
              selected
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
