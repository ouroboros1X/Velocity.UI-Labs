"use client";

import React, { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";

export type OauthAppPermissionsBlockVariant = "Consent" | "Compact";

export interface OauthAppPermissionsBlockProps {
  variant?: OauthAppPermissionsBlockVariant;
  className?: string;
}

const SCOPES = [
  { id: "read:profile", label: "Read profile & email", required: true },
  { id: "read:registry", label: "Discover registry components", required: false },
  { id: "write:webhooks", label: "Manage webhook endpoints", required: false },
];

export function OauthAppPermissionsBlock({
  variant = "Consent",
  className = "",
}: OauthAppPermissionsBlockProps) {
  const [granted, setGranted] = useState<string[]>(["read:profile", "read:registry"]);
  const [approved, setApproved] = useState(false);

  const toggle = (id: string, req: boolean) => {
    if (req) return;
    setApproved(false);
    setGranted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <ShieldCheck className="h-4 w-4 text-emerald-500" />
        <span>Authorize Velocity MCP Client ({variant})</span>
      </div>

      <div className="space-y-2">
        {SCOPES.map((s) => {
          const on = granted.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => toggle(s.id, s.required)}
              className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-left dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="font-semibold">{s.label}</div>
                <code className="font-mono text-[10px] text-zinc-500">{s.id}</code>
              </div>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                  on ? "border-emerald-500 bg-emerald-500 text-white" : "border-zinc-300 dark:border-zinc-700"
                }`}
              >
                {on && <Check className="h-3 w-3" />}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setApproved(true)}
        className="mt-4 w-full rounded-xl bg-emerald-600 py-2 font-semibold text-white hover:bg-emerald-500"
      >
        {approved ? `Authorized (${granted.length} scopes)` : "Approve Access"}
      </button>
    </div>
  );
}
