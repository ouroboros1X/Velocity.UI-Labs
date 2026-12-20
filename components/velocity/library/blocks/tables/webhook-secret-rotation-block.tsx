"use client";

import React, { useState } from "react";
import { KeyRound, RefreshCw } from "lucide-react";

export type WebhookSecretRotationBlockVariant = "DualSecret" | "Compact";

export interface WebhookSecretRotationBlockProps {
  variant?: WebhookSecretRotationBlockVariant;
  className?: string;
}

export function WebhookSecretRotationBlock({
  variant = "DualSecret",
  className = "",
}: WebhookSecretRotationBlockProps) {
  const [rotated, setRotated] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <KeyRound className="h-4 w-4 text-amber-500" />
          Signing Secret Rotation ({variant})
        </span>
        <button
          type="button"
          onClick={() => setRotated((r) => !r)}
          className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 font-semibold text-zinc-950 hover:bg-amber-400"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {rotated ? "Rotated (24h Grace)" : "Rotate Secret"}
        </button>
      </div>

      <div className="space-y-2 font-mono text-[11px]">
        <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 dark:bg-zinc-900">
          <span>Primary</span>
          <span>{rotated ? "whsec_new_9f82a1c4" : "whsec_cur_44b2e019"}</span>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 text-zinc-500 dark:bg-zinc-900">
          <span>Secondary (Grace)</span>
          <span>{rotated ? "whsec_cur_44b2e019" : "None active"}</span>
        </div>
      </div>
    </div>
  );
}
