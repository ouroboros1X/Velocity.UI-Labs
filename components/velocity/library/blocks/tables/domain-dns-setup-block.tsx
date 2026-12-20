"use client";

import React, { useState } from "react";
import { CheckCircle2, Copy, Globe, RefreshCw } from "lucide-react";

export type DomainDnsSetupBlockVariant = "Apex" | "Subdomain";

export interface DomainDnsSetupBlockProps {
  variant?: DomainDnsSetupBlockVariant;
  className?: string;
}

const RECORDS = [
  { type: "A", host: "@", value: "76.76.21.21" },
  { type: "CNAME", host: "www", value: "cname.velocityui.dev" },
  { type: "TXT", host: "_velocity", value: "vel-verify=9a82f1c0" },
];

export function DomainDnsSetupBlock({
  variant = "Apex",
  className = "",
}: DomainDnsSetupBlockProps) {
  const [verified, setVerified] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const copyVal = (val: string, idx: number) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1200);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Globe className="h-4 w-4 text-emerald-500" />
          <span>Custom Domain DNS ({variant})</span>
        </div>
        <button
          type="button"
          onClick={() => setVerified(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          {verified ? <CheckCircle2 className="h-3.5 w-3.5" /> : <RefreshCw className="h-3.5 w-3.5" />}
          {verified ? "DNS Verified" : "Verify Records"}
        </button>
      </div>

      <div className="space-y-2">
        {RECORDS.map((rec, idx) => (
          <div
            key={rec.type}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center gap-3 font-mono">
              <span className="w-12 rounded bg-zinc-200 px-1.5 py-0.5 text-center text-[10px] font-bold dark:bg-zinc-800">
                {rec.type}
              </span>
              <span className="text-zinc-500">{rec.host}</span>
              <span className="font-semibold">{rec.value}</span>
            </div>
            <button
              type="button"
              onClick={() => copyVal(rec.value, idx)}
              className="inline-flex items-center gap-1 text-[11px] text-indigo-600 dark:text-indigo-400"
            >
              <Copy className="h-3 w-3" />
              {copiedIdx === idx ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
