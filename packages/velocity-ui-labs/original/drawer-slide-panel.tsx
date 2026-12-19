"use client";

import React, { useState } from "react";
import { PanelRight, X } from "lucide-react";

export interface DrawerSlidePanelProps {
  className?: string;
}

export function DrawerSlidePanel({ className = "" }: DrawerSlidePanelProps) {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right">("right");

  return (
    <div className={`w-full max-w-sm ${className}`}>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
        >
          <PanelRight className="h-3.5 w-3.5" />
          Open {side} drawer
        </button>
        <button
          type="button"
          onClick={() => setSide((s) => (s === "right" ? "left" : "right"))}
          className="rounded-xl border border-zinc-200 px-2.5 py-2 text-xs dark:border-zinc-800"
        >
          Side: {side}
        </button>
      </div>

      {open && (
        <div className="mt-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between pb-2">
            <span className="font-semibold">Inspector Drawer ({side})</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close drawer"
              className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="text-zinc-500 dark:text-zinc-400">
            Configure token metadata, environment variables, or team permissions without leaving context.
          </p>
        </div>
      )}
    </div>
  );
}
