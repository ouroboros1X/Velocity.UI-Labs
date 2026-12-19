"use client";

import React, { useState } from "react";
import { Blocks, Check } from "lucide-react";

export type EmptyIntegrationsHubBlockVariant = "Cards" | "Compact";

export interface EmptyIntegrationsHubBlockProps {
  variant?: EmptyIntegrationsHubBlockVariant;
  className?: string;
}

const APPS = [
  { id: "github", name: "GitHub", desc: "PR preview links & commit checks" },
  { id: "slack", name: "Slack", desc: "Deploy & alert notifications" },
  { id: "linear", name: "Linear", desc: "Two-way issue sync" },
];

export function EmptyIntegrationsHubBlock({
  variant = "Cards",
  className = "",
}: EmptyIntegrationsHubBlockProps) {
  const [connected, setConnected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setConnected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-dashed border-zinc-300 bg-white p-5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <Blocks className="h-4 w-4 text-indigo-500" />
        <span>Connect Workspace Tools ({variant})</span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {APPS.map((app) => {
          const isOn = connected.includes(app.id);
          return (
            <div
              key={app.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="font-semibold">{app.name}</div>
                <div className="mt-0.5 text-[11px] text-zinc-500">{app.desc}</div>
              </div>
              <button
                type="button"
                onClick={() => toggle(app.id)}
                className={`mt-3 inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold ${
                  isOn
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                }`}
              >
                {isOn && <Check className="h-3 w-3" />}
                {isOn ? "Connected" : "Connect"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
