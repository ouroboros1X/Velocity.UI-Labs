"use client";

import React, { useState } from "react";
import { Check, Plug } from "lucide-react";

const PROVIDERS = [
  { id: "github", name: "GitHub", desc: "Sync component PR previews" },
  { id: "figma", name: "Figma", desc: "Import design tokens & variables" },
  { id: "vercel", name: "Vercel", desc: "Stream edge deployment logs" },
];

export function EmptyIntegrationConnectBlock({ variant = "Grid" }: { variant?: string }) {
  const [connected, setConnected] = useState<string[]>([]);

  const toggle = (id: string) =>
    setConnected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="w-full max-w-lg rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
        <Plug className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Connect your first integration ({variant})</h3>
      <p className="mt-1 text-zinc-500">Select a provider below to stream live events into this workspace.</p>

      <div className="mt-4 grid gap-2.5 text-left sm:grid-cols-3">
        {PROVIDERS.map((p) => {
          const isOn = connected.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => toggle(p.id)}
              className={`rounded-xl border p-3 transition ${
                isOn
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900"
              }`}
            >
              <div className="flex items-center justify-between font-semibold text-zinc-900 dark:text-zinc-100">
                <span>{p.name}</span>
                {isOn && <Check className="h-3.5 w-3.5 text-emerald-500" />}
              </div>
              <p className="mt-1 text-[11px] text-zinc-500">{p.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Demo({ variant = "Grid" }: { variant?: string }) {
  return <EmptyIntegrationConnectBlock variant={variant} />;
}

export default Demo;
