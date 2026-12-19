"use client";

import React, { useState } from "react";
import { Lock } from "lucide-react";

export type TeamSsoEnforcerBlockVariant = "Policy" | "Compact";

export interface TeamSsoEnforcerBlockProps {
  variant?: TeamSsoEnforcerBlockVariant;
  className?: string;
}

export function TeamSsoEnforcerBlock({
  variant = "Policy",
  className = "",
}: TeamSsoEnforcerBlockProps) {
  const [enforceSso, setEnforceSso] = useState(true);
  const [requireMfa, setRequireMfa] = useState(true);
  const [ttl, setTtl] = useState("8h");

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Lock className="h-4 w-4 text-indigo-500" />
          Authentication Policy ({variant})
        </span>
        <select
          value={ttl}
          onChange={(e) => setTtl(e.target.value)}
          className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <option value="1h">Session: 1h</option>
          <option value="8h">Session: 8h</option>
          <option value="24h">Session: 24h</option>
        </select>
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setEnforceSso((v) => !v)}
          className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <span className="font-semibold">Require SAML / OIDC SSO</span>
          <span className={enforceSso ? "text-emerald-500 font-semibold" : "text-zinc-400"}>
            {enforceSso ? "Enforced" : "Optional"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setRequireMfa((v) => !v)}
          className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <span className="font-semibold">Enforce Hardware / TOTP MFA</span>
          <span className={requireMfa ? "text-emerald-500 font-semibold" : "text-zinc-400"}>
            {requireMfa ? "Enforced" : "Optional"}
          </span>
        </button>
      </div>
    </div>
  );
}
