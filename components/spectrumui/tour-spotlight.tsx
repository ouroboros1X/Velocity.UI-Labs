"use client";

import React, { useState } from "react";

export interface TourStep {
  target: string;
  title: string;
  description: string;
}

export interface TourSpotlightProps {
  steps?: TourStep[];
  className?: string;
}

const DEFAULT_STEPS: TourStep[] = [
  { target: "upload", title: "Import Components", description: "Install packages or copy standalone TypeScript modules directly." },
  { target: "theme", title: "Customize Tokens", description: "Adjust accent palette, spacing, and dark mode contrast." },
  { target: "publish", title: "Sync Registry & MCP", description: "Expose every component automatically to AI coding assistants." },
];

export function TourSpotlight({ steps = DEFAULT_STEPS, className = "" }: TourSpotlightProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [open, setOpen] = useState(true);
  const current = steps[stepIdx];

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Workspace Toolbar</span>
        {!open && (
          <button
            type="button"
            onClick={() => {
              setStepIdx(0);
              setOpen(true);
            }}
            className="rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white"
          >
            Start Tour
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {steps.map((s, idx) => {
          const highlighted = open && idx === stepIdx;
          return (
            <div
              key={s.target}
              className={`rounded-xl border p-2.5 text-center text-xs font-medium capitalize transition ${
                highlighted
                  ? "border-indigo-500 bg-indigo-500/10 text-indigo-700 ring-2 ring-indigo-500/30 dark:text-indigo-300"
                  : "border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900"
              }`}
            >
              {s.target}
            </div>
          );
        })}
      </div>

      {open && current && (
        <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">{current.title}</span>
            <span className="font-mono text-[10px] text-zinc-500">
              {stepIdx + 1} / {steps.length}
            </span>
          </div>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">{current.description}</p>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[11px] text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            >
              Skip
            </button>
            <div className="flex gap-1.5">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] disabled:opacity-40 dark:border-zinc-700"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => (stepIdx === steps.length - 1 ? setOpen(false) : setStepIdx((i) => i + 1))}
                className="rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white dark:bg-indigo-500"
              >
                {stepIdx === steps.length - 1 ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
