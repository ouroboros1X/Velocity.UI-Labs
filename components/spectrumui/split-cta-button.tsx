"use client";

import React, { useState } from "react";
import { ChevronDown, Rocket } from "lucide-react";

export interface SplitCtaButtonProps {
  className?: string;
}

const ACTIONS = ["Deploy Now", "Deploy Preview", "Schedule Rollout"] as const;

export function SplitCtaButton({ className = "" }: SplitCtaButtonProps) {
  const [selected, setSelected] = useState<(typeof ACTIONS)[number]>(ACTIONS[0]);
  const [open, setOpen] = useState(false);
  const [triggered, setTriggered] = useState(false);

  return (
    <div className={`relative inline-block ${className}`}>
      <div className="inline-flex overflow-hidden rounded-xl border border-indigo-600 bg-indigo-600 text-white shadow-sm">
        <button
          type="button"
          onClick={() => {
            setTriggered(true);
            setTimeout(() => setTriggered(false), 1400);
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold transition hover:bg-indigo-500"
        >
          <Rocket className="h-3.5 w-3.5" />
          <span>{triggered ? "Triggered!" : selected}</span>
        </button>
        <button
          type="button"
          aria-label="Choose deployment mode"
          onClick={() => setOpen((o) => !o)}
          className="border-l border-indigo-500 px-2 py-2 transition hover:bg-indigo-500"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {open && (
        <div className="absolute right-0 z-20 mt-1.5 w-44 rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          {ACTIONS.map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => {
                setSelected(action);
                setOpen(false);
              }}
              className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                selected === action
                  ? "bg-indigo-500/10 font-semibold text-indigo-600 dark:text-indigo-400"
                  : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              }`}
            >
              {action}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
