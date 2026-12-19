"use client";

import React, { useState } from "react";
import { CheckCircle2, Globe, RefreshCw } from "lucide-react";

export type SsoDomainVerificationBlockVariant = "List" | "Compact";

export interface SsoDomainVerificationBlockProps {
  variant?: SsoDomainVerificationBlockVariant;
  className?: string;
}

const INITIAL_DOMAINS = [
  { id: "d1", domain: "acme-corp.io", status: "Verified" },
  { id: "d2", domain: "eu.acme-corp.io", status: "Pending TXT" },
];

export function SsoDomainVerificationBlock({
  variant = "List",
  className = "",
}: SsoDomainVerificationBlockProps) {
  const [domains, setDomains] = useState(INITIAL_DOMAINS);

  const verifyAll = () => {
    setDomains((prev) => prev.map((d) => ({ ...d, status: "Verified" })));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Globe className="h-4 w-4 text-indigo-500" />
          SSO Verified Domains ({variant})
        </span>
        <button
          type="button"
          onClick={verifyAll}
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-500"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Re-verify
        </button>
      </div>

      <div className="space-y-2">
        {domains.map((d) => (
          <div
            key={d.id}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <span className="font-mono font-semibold">{d.domain}</span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                d.status === "Verified"
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
              }`}
            >
              {d.status === "Verified" && <CheckCircle2 className="h-3 w-3" />}
              {d.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
