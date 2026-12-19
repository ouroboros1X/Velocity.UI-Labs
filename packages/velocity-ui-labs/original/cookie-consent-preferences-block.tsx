"use client";

import React, { useState } from "react";
import { Cookie, ShieldCheck } from "lucide-react";

export type CookieConsentPreferencesBlockVariant = "Banner" | "Modal";

export interface CookieConsentPreferencesBlockProps {
  variant?: CookieConsentPreferencesBlockVariant;
  className?: string;
}

export function CookieConsentPreferencesBlock({
  variant = "Banner",
  className = "",
}: CookieConsentPreferencesBlockProps) {
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Cookie className="h-4 w-4 text-amber-500" />
          <span>Cookie & Privacy Preferences ({variant})</span>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Preferences saved
          </span>
        )}
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div className="font-semibold">Essential</div>
          <div className="mt-0.5 text-[11px] text-zinc-500">Always active</div>
        </div>

        <button
          type="button"
          onClick={() => setAnalytics((v) => !v)}
          className="flex items-center justify-between rounded-xl border border-zinc-200 p-3 text-left text-xs dark:border-zinc-800"
        >
          <div>
            <div className="font-semibold">Analytics</div>
            <div className="text-[11px] text-zinc-500">{analytics ? "Enabled" : "Disabled"}</div>
          </div>
          <span className={`h-3 w-3 rounded-full ${analytics ? "bg-emerald-500" : "bg-zinc-400"}`} />
        </button>

        <button
          type="button"
          onClick={() => setMarketing((v) => !v)}
          className="flex items-center justify-between rounded-xl border border-zinc-200 p-3 text-left text-xs dark:border-zinc-800"
        >
          <div>
            <div className="font-semibold">Marketing</div>
            <div className="text-[11px] text-zinc-500">{marketing ? "Enabled" : "Disabled"}</div>
          </div>
          <span className={`h-3 w-3 rounded-full ${marketing ? "bg-emerald-500" : "bg-zinc-400"}`} />
        </button>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            setAnalytics(false);
            setMarketing(false);
            setSaved(true);
          }}
          className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium dark:border-zinc-800"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-amber-500 dark:text-zinc-950"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
}
