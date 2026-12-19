"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export interface StepItem {
  label: string;
  description: string;
}

export interface StepperWizardProps {
  steps?: StepItem[];
  className?: string;
}

const DEFAULT_STEPS: StepItem[] = [
  { label: "Account", description: "Configure workspace slug and owner email." },
  { label: "Tokens", description: "Select accent palette and dark mode contrast." },
  { label: "Deploy", description: "Publish package exports and sync Velocity MCP." },
];

export function StepperWizard({ steps = DEFAULT_STEPS, className = "" }: StepperWizardProps) {
  const [active, setActive] = useState(1);

  return (
    <div className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        {steps.map((s, idx) => {
          const done = idx < active;
          const current = idx === active;
          return (
            <React.Fragment key={s.label}>
              <button
                type="button"
                onClick={() => setActive(idx)}
                className="flex items-center gap-2 text-left focus:outline-none"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold transition ${
                    done
                      ? "bg-emerald-500 text-white"
                      : current
                        ? "bg-indigo-600 text-white ring-2 ring-indigo-500/30"
                        : "bg-zinc-100 text-zinc-500 dark:bg-zinc-900"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </span>
                <span className={`font-medium ${current ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500"}`}>
                  {s.label}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <div className={`h-px flex-1 ${done ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-800"}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="font-semibold text-zinc-900 dark:text-zinc-100">
          {steps[active]?.label ?? "Completed"}
        </div>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          {steps[active]?.description ?? "All steps finished successfully."}
        </p>
      </div>

      <div className="mt-3 flex justify-between">
        <button
          type="button"
          disabled={active === 0}
          onClick={() => setActive((a) => Math.max(0, a - 1))}
          className="rounded-lg border border-zinc-200 px-3 py-1.5 font-medium text-zinc-700 disabled:opacity-40 dark:border-zinc-800 dark:text-zinc-300"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setActive((a) => (a >= steps.length ? 0 : a + 1))}
          className="rounded-lg bg-zinc-900 px-3 py-1.5 font-medium text-white dark:bg-indigo-500"
        >
          {active >= steps.length ? "Reset" : active === steps.length - 1 ? "Complete" : "Next step"}
        </button>
      </div>
    </div>
  );
}
