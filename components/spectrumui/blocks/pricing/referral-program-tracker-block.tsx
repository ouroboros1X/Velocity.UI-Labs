"use client";

import React, { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";

export type ReferralProgramTrackerBlockVariant = "Dashboard" | "Compact";

export interface ReferralProgramTrackerBlockProps {
  variant?: ReferralProgramTrackerBlockVariant;
  className?: string;
}

export function ReferralProgramTrackerBlock({
  variant = "Dashboard",
  className = "",
}: ReferralProgramTrackerBlockProps) {
  const [copied, setCopied] = useState(false);
  const link = "https://velocityui.dev/r/vk-882a";

  const copyLink = () => {
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Gift className="h-4 w-4 text-fuchsia-500" />
          Partner Referral Credits ({variant})
        </span>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-600 dark:text-emerald-400">
          $150 Earned
        </span>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-900">
        <code className="flex-1 truncate font-mono text-[11px]">{link}</code>
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy Link"}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-lg font-bold">14</div>
          <div className="text-[10px] text-zinc-500">Clicks</div>
        </div>
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-lg font-bold">6</div>
          <div className="text-[10px] text-zinc-500">Signups</div>
        </div>
        <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
          <div className="text-lg font-bold">3</div>
          <div className="text-[10px] text-zinc-500">Converted</div>
        </div>
      </div>
    </div>
  );
}
