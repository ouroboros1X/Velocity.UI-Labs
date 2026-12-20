"use client";

import React, { useState } from "react";
import { Check, Minus, Sparkles } from "lucide-react";

export type PricingTierComparisonBlockVariant = "Annual" | "Monthly";

export interface PricingTierComparisonBlockProps {
  variant?: PricingTierComparisonBlockVariant;
  className?: string;
}

const PLANS = [
  { id: "starter", name: "Starter", monthly: 0, annual: 0, cta: "Start Free" },
  { id: "pro", name: "Pro", monthly: 29, annual: 24, cta: "Upgrade to Pro", featured: true },
  { id: "enterprise", name: "Enterprise", monthly: 99, annual: 79, cta: "Contact Sales" },
];

const ROWS = [
  { feature: "Registry Components & Blocks", values: ["150+", "All 550+", "All + Custom"] },
  { feature: "MCP Discovery Server", values: [true, true, true] },
  { feature: "Team Seats Included", values: ["1", "10", "Unlimited"] },
  { feature: "SAML / OIDC SSO", values: [false, false, true] },
  { feature: "SOC2 Audit Export", values: [false, true, true] },
];

export function PricingTierComparisonBlock({
  variant = "Annual",
  className = "",
}: PricingTierComparisonBlockProps) {
  const [annual, setAnnual] = useState(variant === "Annual");
  const [selectedPlan, setSelectedPlan] = useState("pro");

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div>
          <h3 className="text-base font-semibold">Compare Plans</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Transparent per-workspace pricing with instant seat scaling
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAnnual((a) => !a)}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900"
        >
          <span className={!annual ? "font-semibold" : "text-zinc-400"}>Monthly</span>
          <span
            className={`inline-flex h-4 w-8 items-center rounded-full p-0.5 transition ${
              annual ? "bg-indigo-600" : "bg-zinc-400"
            }`}
          >
            <span
              className={`h-3 w-3 rounded-full bg-white transition ${
                annual ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
          <span className={annual ? "font-semibold text-indigo-600 dark:text-indigo-400" : "text-zinc-400"}>
            Annual (-20%)
          </span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-y border-zinc-200 dark:border-zinc-800">
              <th className="py-3 pr-4 font-medium text-zinc-500 dark:text-zinc-400">Capability</th>
              {PLANS.map((plan) => {
                const price = annual ? plan.annual : plan.monthly;
                const active = selectedPlan === plan.id;
                return (
                  <th key={plan.id} className="px-3 py-3 text-center">
                    <div
                      className={`rounded-xl border p-3 transition ${
                        plan.featured || active
                          ? "border-indigo-500/50 bg-indigo-500/5"
                          : "border-zinc-200 dark:border-zinc-800"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1 font-semibold">
                        {plan.featured && <Sparkles className="h-3 w-3 text-indigo-500" />}
                        {plan.name}
                      </div>
                      <div className="mt-1 text-lg font-bold tabular-nums">
                        ${price}
                        <span className="text-[11px] font-normal text-zinc-500">/mo</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`mt-2 w-full rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                          active
                            ? "bg-indigo-600 text-white"
                            : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                        }`}
                      >
                        {active ? "Selected" : plan.cta}
                      </button>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {ROWS.map((row) => (
              <tr key={row.feature}>
                <td className="py-3 pr-4 font-medium">{row.feature}</td>
                {row.values.map((val, idx) => (
                  <td key={idx} className="px-3 py-3 text-center">
                    {typeof val === "boolean" ? (
                      val ? (
                        <Check className="mx-auto h-4 w-4 text-emerald-500" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-zinc-300 dark:text-zinc-700" />
                      )
                    ) : (
                      <span className="font-medium text-zinc-700 dark:text-zinc-300">{val}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
