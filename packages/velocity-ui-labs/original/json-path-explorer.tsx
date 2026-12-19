"use client";

import React, { useState } from "react";
import { Braces, Check, Copy } from "lucide-react";

export interface JsonPathExplorerProps {
  className?: string;
}

const NODES = [
  { path: "user.id", value: '"usr_92a1"', type: "string" },
  { path: "user.plan", value: '"enterprise"', type: "string" },
  { path: "user.seats", value: "24", type: "number" },
  { path: "user.sso.enabled", value: "true", type: "boolean" },
];

export function JsonPathExplorer({ className = "" }: JsonPathExplorerProps) {
  const [selectedPath, setSelectedPath] = useState(NODES[0].path);
  const [copied, setCopied] = useState(false);

  const selectNode = (path: string) => {
    setSelectedPath(path);
    navigator.clipboard?.writeText(path).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Braces className="h-4 w-4 text-amber-500" />
          <span>JSON Path Inspector</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] dark:bg-zinc-900">
          {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3 text-zinc-400" />}
          {selectedPath}
        </span>
      </div>

      <div className="space-y-1.5 rounded-xl bg-zinc-950 p-3 font-mono text-[11px]">
        {NODES.map((node) => (
          <button
            key={node.path}
            type="button"
            onClick={() => selectNode(node.path)}
            className={`flex w-full items-center justify-between rounded-md px-2 py-1 text-left transition ${
              selectedPath === node.path ? "bg-amber-500/20 text-amber-200" : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            <span>
              {node.path}: <span className="text-emerald-300">{node.value}</span>
            </span>
            <span className="text-[10px] text-zinc-500">{node.type}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
