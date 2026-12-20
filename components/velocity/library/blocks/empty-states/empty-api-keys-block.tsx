"use client";

import React, { useState } from "react";
import { KeyRound, Plus } from "lucide-react";

export type EmptyApiKeysBlockVariant = "Guided" | "Minimal";

export interface EmptyApiKeysBlockProps {
  variant?: EmptyApiKeysBlockVariant;
  className?: string;
}

export function EmptyApiKeysBlock({
  variant = "Guided",
  className = "",
}: EmptyApiKeysBlockProps) {
  const [createdKey, setCreatedKey] = useState<string | null>(null);

  return (
    <div
      className={`w-full rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
        <KeyRound className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold">No API Keys Created Yet ({variant})</h3>
      <p className="mt-1 text-zinc-500 dark:text-zinc-400">
        Generate your first scoped secret key to authenticate CLI and MCP requests.
      </p>

      {createdKey && (
        <div className="mx-auto mt-3 max-w-sm rounded-lg bg-zinc-950 px-3 py-2 font-mono text-[11px] text-emerald-300">
          {createdKey}
        </div>
      )}

      <button
        type="button"
        onClick={() => setCreatedKey("vel_live_98c4f1a0e22b4d91")}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 font-semibold text-white hover:bg-indigo-500"
      >
        <Plus className="h-3.5 w-3.5" />
        Create First API Key
      </button>
    </div>
  );
}
