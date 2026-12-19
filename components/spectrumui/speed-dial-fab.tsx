"use client";

import React, { useState } from "react";
import { Copy, Plus, Share2, Sparkles } from "lucide-react";

export interface SpeedDialFabProps {
  className?: string;
}

export function SpeedDialFab({ className = "" }: SpeedDialFabProps) {
  const [open, setOpen] = useState(true);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const actions = [
    { id: "copy", label: "Copy JSON", icon: <Copy className="h-3.5 w-3.5" /> },
    { id: "share", label: "Share URL", icon: <Share2 className="h-3.5 w-3.5" /> },
    { id: "ai", label: "Ask AI", icon: <Sparkles className="h-3.5 w-3.5" /> },
  ];

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      className={`relative flex h-44 w-56 items-end justify-end rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      {lastAction && (
        <span className="absolute top-3 left-3 rounded-md bg-zinc-200/70 px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
          {lastAction}
        </span>
      )}

      <div className="flex flex-col items-end gap-2">
        {open &&
          actions.map((act) => (
            <button
              key={act.id}
              type="button"
              onClick={() => setLastAction(act.label)}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-medium text-zinc-800 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <span>{act.label}</span>
              {act.icon}
            </button>
          ))}

        <button
          type="button"
          aria-expanded={open}
          aria-label="Toggle quick actions"
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md transition-transform hover:bg-indigo-500"
        >
          <Plus className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-45" : ""}`} />
        </button>
      </div>
    </div>
  );
}
