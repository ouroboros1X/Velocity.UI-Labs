"use client";

import React, { useState } from "react";
import { Cpu, Globe, Lock, Zap } from "lucide-react";

const TILES = [
  { id: "edge", title: "Global Edge Delivery", desc: "Sub-25ms registry responses across 38 edge PoPs.", icon: <Globe className="h-4 w-4 text-indigo-500" />, span: "md:col-span-2" },
  { id: "typed", title: "Strict TypeScript", desc: "Full .d.ts exports for every component and block.", icon: <Cpu className="h-4 w-4 text-emerald-500" />, span: "" },
  { id: "secure", title: "Verified Provenance", desc: "Every shipped module passes license and AST audits.", icon: <Lock className="h-4 w-4 text-amber-500" />, span: "" },
  { id: "mcp", title: "Canonical MCP Sync", desc: "AI coding assistants query the exact same registry metadata.", icon: <Zap className="h-4 w-4 text-cyan-500" />, span: "md:col-span-2" },
];

export function FeatureBentoShowcaseBlock({ variant = "Bento" }: { variant?: string }) {
  const [active, setActive] = useState("edge");

  return (
    <section className="w-full space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Built for production teams ({variant})</h3>
          <p className="text-zinc-500">Click any capability tile to inspect details</p>
        </div>
        <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">{active}</span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {TILES.map((t) => {
          const isOn = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`${t.span} rounded-2xl border p-4 text-left transition ${
                isOn
                  ? "border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/20"
                  : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900"
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-xs dark:bg-zinc-950">
                {t.icon}
              </div>
              <div className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t.title}</div>
              <p className="mt-1 text-zinc-500 dark:text-zinc-400">{t.desc}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function Demo({ variant = "Bento" }: { variant?: string }) {
  return <FeatureBentoShowcaseBlock variant={variant} />;
}

export default Demo;
