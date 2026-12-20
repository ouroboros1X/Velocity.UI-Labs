"use client";

import React, { useState } from "react";
import { Key, Plus, Trash2 } from "lucide-react";

export type SshKeyManagerBlockVariant = "List" | "Compact";

export interface SshKeyManagerBlockProps {
  variant?: SshKeyManagerBlockVariant;
  className?: string;
}

const INITIAL_KEYS = [
  { id: "k1", label: "MacBook Pro M4", fingerprint: "SHA256:9f82a1c4e0b1" },
  { id: "k2", label: "CI Runner Deploy", fingerprint: "SHA256:3d19b7a2c8f4" },
];

export function SshKeyManagerBlock({
  variant = "List",
  className = "",
}: SshKeyManagerBlockProps) {
  const [keys, setKeys] = useState(INITIAL_KEYS);
  const [label, setLabel] = useState("");

  const addKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) return;
    setKeys((prev) => [
      ...prev,
      { id: `k-${Date.now()}`, label: label.trim(), fingerprint: "SHA256:7c41d0e9a2b8" },
    ]);
    setLabel("");
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <Key className="h-4 w-4 text-amber-500" />
        <span>SSH Public Keys ({variant})</span>
      </div>

      <div className="space-y-2">
        {keys.map((k) => (
          <div
            key={k.id}
            className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <div className="font-semibold">{k.label}</div>
              <code className="font-mono text-[10px] text-zinc-500">{k.fingerprint}</code>
            </div>
            <button
              type="button"
              onClick={() => setKeys((prev) => prev.filter((x) => x.id !== k.id))}
              aria-label={`Revoke ${k.label}`}
              className="text-zinc-400 hover:text-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={addKey} className="mt-3 flex gap-2">
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Key label (e.g. Work Laptop)"
          className="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 outline-none dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-900 px-3 font-medium text-white dark:bg-amber-500 dark:text-zinc-950"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Key
        </button>
      </form>
    </div>
  );
}
