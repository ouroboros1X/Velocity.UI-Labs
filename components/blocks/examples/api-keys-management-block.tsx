"use client";

import React, { useState } from "react";
import { Check, Copy, Eye, EyeOff, Plus, Trash2 } from "lucide-react";

interface ApiKeyRow {
  id: string;
  label: string;
  secret: string;
  created: string;
}

export function ApiKeysManagementBlock({ variant = "List" }: { variant?: string }) {
  const [keys, setKeys] = useState<ApiKeyRow[]>([
    { id: "1", label: "Production CI", secret: "vel_live_98f2a4c1d7e0", created: "Dec 12" },
    { id: "2", label: "Staging MCP", secret: "vel_test_31b8e9a04c2f", created: "Dec 16" },
  ]);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const createKey = () => {
    const id = String(Date.now());
    setKeys((prev) => [
      ...prev,
      { id, label: `Token #${prev.length + 1}`, secret: `vel_live_${id.slice(-8)}a9`, created: "Just now" },
    ]);
  };

  const copy = (row: ApiKeyRow) => {
    navigator.clipboard?.writeText(row.secret);
    setCopiedId(row.id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  return (
    <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">API Keys ({variant})</h3>
          <p className="text-zinc-500">Manage scoped tokens for CLI and MCP access</p>
        </div>
        <button
          type="button"
          onClick={createKey}
          className="inline-flex items-center gap-1 rounded-xl bg-zinc-950 px-3 py-1.5 font-semibold text-white dark:bg-indigo-500"
        >
          <Plus className="h-3.5 w-3.5" />
          New key
        </button>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {keys.map((k) => {
          const shown = Boolean(revealed[k.id]);
          return (
            <div key={k.id} className="flex items-center justify-between gap-2 py-2.5">
              <div>
                <div className="font-medium text-zinc-900 dark:text-zinc-100">{k.label}</div>
                <div className="font-mono text-[11px] text-zinc-500">
                  {shown ? k.secret : `${k.secret.slice(0, 9)}••••••••`} · {k.created}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Toggle reveal"
                  onClick={() => setRevealed((p) => ({ ...p, [k.id]: !p[k.id] }))}
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  {shown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  aria-label="Copy token"
                  onClick={() => copy(k)}
                  className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  {copiedId === k.id ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  aria-label="Revoke token"
                  onClick={() => setKeys((prev) => prev.filter((x) => x.id !== k.id))}
                  className="rounded-lg p-1.5 text-zinc-500 hover:text-rose-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Demo({ variant = "List" }: { variant?: string }) {
  return <ApiKeysManagementBlock variant={variant} />;
}

export default Demo;
