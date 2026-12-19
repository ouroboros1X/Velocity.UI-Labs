"use client";

import React, { useState } from "react";
import { CheckCircle2, Copy, ShieldCheck } from "lucide-react";

export type TwoFactorSetupBlockVariant = "Authenticator" | "BackupCodes";

export interface TwoFactorSetupBlockProps {
  variant?: TwoFactorSetupBlockVariant;
  className?: string;
}

const BACKUP_CODES = ["VEL-9182", "VEL-4401", "VEL-7739", "VEL-2058"];

export function TwoFactorSetupBlock({
  variant = "Authenticator",
  className = "",
}: TwoFactorSetupBlockProps) {
  const [code, setCode] = useState("482910");
  const [enabled, setEnabled] = useState(false);
  const [copied, setCopied] = useState(false);

  const secret = "JBSWY3DPEHPK3PXP";

  const copySecret = () => {
    navigator.clipboard?.writeText(secret).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>Two-Factor Authentication ({variant})</span>
        </div>
        {enabled && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3 w-3" />
            Enabled
          </span>
        )}
      </div>

      {variant === "Authenticator" ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
            <code className="font-mono text-xs">{secret}</code>
            <button
              type="button"
              onClick={copySecret}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400"
            >
              <Copy className="h-3 w-3" />
              {copied ? "Copied" : "Copy Key"}
            </button>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="6-digit code"
              className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
            <button
              type="button"
              onClick={() => setEnabled(true)}
              className="h-9 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              Verify & Enable
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {BACKUP_CODES.map((c) => (
            <div
              key={c}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-center font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900"
            >
              {c}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
