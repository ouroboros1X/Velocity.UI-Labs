"use client";

import React, { useState } from "react";
import { Plus, Shield, Trash2 } from "lucide-react";

export type IpAllowlistRulesBlockVariant = "CIDR" | "Compact";

export interface IpAllowlistRulesBlockProps {
  variant?: IpAllowlistRulesBlockVariant;
  className?: string;
}

const INITIAL_IPS = [
  { id: "ip1", cidr: "198.51.100.0/24", label: "SF HQ VPN" },
  { id: "ip2", cidr: "203.0.113.14/32", label: "GitHub Actions Runner" },
];

export function IpAllowlistRulesBlock({
  variant = "CIDR",
  className = "",
}: IpAllowlistRulesBlockProps) {
  const [rules, setRules] = useState(INITIAL_IPS);
  const [cidr, setCidr] = useState("");

  const addIp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cidr.trim()) return;
    setRules((prev) => [...prev, { id: `ip-${Date.now()}`, cidr: cidr.trim(), label: "Custom Rule" }]);
    setCidr("");
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <Shield className="h-4 w-4 text-emerald-500" />
        <span>IP Allowlist ({variant})</span>
      </div>

      <div className="space-y-2">
        {rules.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <code className="font-mono font-semibold">{r.cidr}</code>
              <div className="text-[11px] text-zinc-500">{r.label}</div>
            </div>
            <button
              type="button"
              onClick={() => setRules((prev) => prev.filter((x) => x.id !== r.id))}
              aria-label={`Remove ${r.cidr}`}
              className="text-zinc-400 hover:text-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={addIp} className="mt-3 flex gap-2">
        <input
          type="text"
          value={cidr}
          onChange={(e) => setCidr(e.target.value)}
          placeholder="192.0.2.0/24"
          className="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono outline-none dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-900 px-3 font-medium text-white dark:bg-emerald-500 dark:text-zinc-950"
        >
          <Plus className="h-3.5 w-3.5" />
          Allow
        </button>
      </form>
    </div>
  );
}
