"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

const TIERS = [
  { name: "Starter", monthly: 0, annual: 0, desc: "For personal prototypes", features: ["Core registry access", "MIT primitives", "Community docs"] },
  { name: "Pro", monthly: 29, annual: 24, desc: "For product teams", featured: true, features: ["All 600+ components", "240+ production blocks", "Velocity MCP server"] },
  { name: "Enterprise", monthly: 99, annual: 79, desc: "For organizations", features: ["Custom design tokens", "Private npm mirror", "Dedicated SLA"] },
];

export function PricingThreeTierBlock({ variant = "Cards" }: { variant?: string }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="w-full space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">Simple, transparent pricing ({variant})</h3>
          <p className="text-zinc-500">Switch between monthly and annual billing</p>
        </div>
        <div className="inline-flex rounded-full bg-zinc-100 p-1 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`rounded-full px-3 py-1 font-medium ${!annual ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white" : "text-zinc-500"}`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`rounded-full px-3 py-1 font-medium ${annual ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-white" : "text-zinc-500"}`}
          >
            Annual (-20%)
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {TIERS.map((tier) => {
          const price = annual ? tier.annual : tier.monthly;
          return (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl border p-4 ${
                tier.featured
                  ? "border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/20"
                  : "border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{tier.name}</span>
                  {tier.featured && (
                    <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold text-white">Popular</span>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-zinc-500">{tier.desc}</p>
                <div className="mt-3 text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                  ${price}
                  <span className="text-xs font-normal text-zinc-500">/mo</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-zinc-600 dark:text-zinc-400">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                className={`mt-4 w-full rounded-xl py-2 font-semibold ${
                  tier.featured
                    ? "bg-indigo-600 text-white hover:bg-indigo-500"
                    : "border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                }`}
              >
                Choose {tier.name}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Demo({ variant = "Cards" }: { variant?: string }) {
  return <PricingThreeTierBlock variant={variant} />;
}

export default Demo;
