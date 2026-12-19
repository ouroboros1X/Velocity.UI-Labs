"use client";

import React, { useState } from "react";
import { Check, PlusCircle } from "lucide-react";

export type CheckoutUpsellAddonBlockVariant = "Checklist" | "Compact";

export interface CheckoutUpsellAddonBlockProps {
  variant?: CheckoutUpsellAddonBlockVariant;
  className?: string;
}

const ADDONS = [
  { id: "sla", name: "99.99% Priority SLA", price: 49, desc: "15-minute incident response guarantee" },
  { id: "ip", name: "Dedicated Static IP", price: 19, desc: "Allowlist egress traffic for enterprise DBs" },
  { id: "audit", name: "365-Day Audit Retention", price: 29, desc: "Extended immutable compliance exports" },
];

export function CheckoutUpsellAddonBlock({
  variant = "Checklist",
  className = "",
}: CheckoutUpsellAddonBlockProps) {
  const [selected, setSelected] = useState<string[]>(["sla"]);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addonTotal = ADDONS.filter((a) => selected.includes(a.id)).reduce((s, a) => s + a.price, 0);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <PlusCircle className="h-4 w-4 text-indigo-500" />
          <span>Recommended Add-ons ({variant})</span>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums">+${addonTotal}/mo</span>
      </div>

      <div className="space-y-2">
        {ADDONS.map((addon) => {
          const active = selected.includes(addon.id);
          return (
            <button
              key={addon.id}
              type="button"
              onClick={() => toggle(addon.id)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left text-xs transition ${
                active
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
              }`}
            >
              <div>
                <div className="font-semibold">{addon.name}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{addon.desc}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold">+${addon.price}</span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                    active ? "border-indigo-500 bg-indigo-500 text-white" : "border-zinc-300 dark:border-zinc-700"
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
