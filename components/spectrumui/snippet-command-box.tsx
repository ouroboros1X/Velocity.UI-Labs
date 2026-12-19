"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface SnippetCommandBoxProps {
  commands?: Record<string, string>;
  className?: string;
}

const DEFAULT_COMMANDS: Record<string, string> = {
  npm: "npm install velocity-ui-labs",
  pnpm: "pnpm add velocity-ui-labs",
  bun: "bun add velocity-ui-labs",
};

export function SnippetCommandBox({
  commands = DEFAULT_COMMANDS,
  className = "",
}: SnippetCommandBoxProps) {
  const managers = Object.keys(commands);
  const [pm, setPm] = useState(managers[0] ?? "npm");
  const [copied, setCopied] = useState(false);
  const cmd = commands[pm] ?? "";

  const copy = () => {
    navigator.clipboard?.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-xs text-zinc-100 shadow-sm dark:border-zinc-800 ${className}`}>
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
        <div className="flex gap-1">
          {managers.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setPm(m)}
              className={`rounded-md px-2 py-0.5 font-mono text-[11px] transition ${
                pm === m ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy install command"
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] text-zinc-400 hover:bg-zinc-800 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <div className="flex items-center gap-2 px-3.5 py-3 font-mono text-[11px]">
        <span className="select-none text-emerald-400">$</span>
        <code className="truncate">{cmd}</code>
      </div>
    </div>
  );
}
