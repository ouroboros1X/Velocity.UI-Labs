"use client";

import React, { useState } from "react";
import { ArrowDown, Cpu } from "lucide-react";

export type AiModelFallbackChainBlockVariant = "Chain" | "Compact";

export interface AiModelFallbackChainBlockProps {
  variant?: AiModelFallbackChainBlockVariant;
  className?: string;
}

const INITIAL_CHAIN = [
  { id: "primary", name: "Velocity-Pro", timeoutMs: 2500, enabled: true },
  { id: "secondary", name: "Velocity-Flash", timeoutMs: 1200, enabled: true },
  { id: "local", name: "Velocity-Mini (Edge)", timeoutMs: 600, enabled: false },
];

export function AiModelFallbackChainBlock({
  variant = "Chain",
  className = "",
}: AiModelFallbackChainBlockProps) {
  const [nodes, setNodes] = useState(INITIAL_CHAIN);

  const toggle = (id: string) => {
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n)));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <Cpu className="h-4 w-4 text-violet-500" />
        <span>Model Fallback Chain ({variant})</span>
      </div>

      <div className="space-y-1.5">
        {nodes.map((node, idx) => (
          <React.Fragment key={node.id}>
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
              <div>
                <div className="font-semibold">{node.name}</div>
                <div className="font-mono text-[10px] text-zinc-500">Timeout: {node.timeoutMs}ms</div>
              </div>
              <button
                type="button"
                onClick={() => toggle(node.id)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  node.enabled
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-zinc-200 text-zinc-500 dark:bg-zinc-800"
                }`}
              >
                {node.enabled ? "Active" : "Bypassed"}
              </button>
            </div>
            {idx < nodes.length - 1 && (
              <div className="flex justify-center text-zinc-400">
                <ArrowDown className="h-3.5 w-3.5" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
