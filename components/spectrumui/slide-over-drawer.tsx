"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export interface SlideOverDrawerProps {
  title?: string;
  className?: string;
}

export function SlideOverDrawer({
  title = "Component Inspector",
  className = "",
}: SlideOverDrawerProps) {
  const [open, setOpen] = useState(true);

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      className={`relative h-48 w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-zinc-900 px-3 py-1.5 font-medium text-white dark:bg-indigo-500"
      >
        Open Slide-Over
      </button>

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/35 backdrop-blur-[1px]"
          />
          <aside
            role="dialog"
            aria-label={title}
            className="absolute inset-y-0 right-0 flex w-56 flex-col justify-between border-l border-zinc-200 bg-white p-4 shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">{title}</span>
                <button
                  type="button"
                  aria-label="Close drawer"
                  onClick={() => setOpen(false)}
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 leading-relaxed text-zinc-500 dark:text-zinc-400">
                Press Escape or click the backdrop to dismiss this slide-over panel.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full rounded-lg bg-indigo-600 py-1.5 font-semibold text-white hover:bg-indigo-500"
            >
              Done
            </button>
          </aside>
        </>
      )}
    </div>
  );
}
