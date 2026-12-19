"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export function HeroSplitProductBlock({ variant = "Split" }: { variant?: string }) {
  const [copied, setCopied] = useState(false);

  const copyCli = () => {
    navigator.clipboard?.writeText("npx velocity-ui init");
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <section className="w-full rounded-2xl border border-zinc-200 bg-white p-6 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-3 w-3" />
            Velocity 2.0 · {variant}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Ship accessible interfaces twice as fast.
          </h2>
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Standalone React and TypeScript primitives with zero lock-in, dark mode tokens, and canonical MCP discovery.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 font-semibold text-white hover:bg-zinc-800 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              Browse library
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={copyCli}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-mono text-[11px] text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <span>$ npx velocity-ui init</span>
              {copied && <Check className="h-3.5 w-3.5 text-emerald-500" />}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between pb-3">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">Registry Telemetry</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
              99.98% uptime
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Components", val: "613+" },
              { label: "Blocks", val: "248+" },
              { label: "Type Errors", val: "0" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="text-[10px] text-zinc-500">{stat.label}</div>
                <div className="mt-1 font-mono text-base font-bold text-zinc-900 dark:text-zinc-100">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Demo({ variant = "Split" }: { variant?: string }) {
  return <HeroSplitProductBlock variant={variant} />;
}

export default Demo;
