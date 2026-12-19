"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface CopySnippetInlineProps {
  className?: string;
}

export function CopySnippetInline({ className = "" }: CopySnippetInlineProps) {
  const [copied, setCopied] = useState(false);
  const cmd = "npx velocity-ui init --yes";

  const copy = () => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-zinc-100 shadow-sm dark:border-zinc-800 ${className}`}
    >
      <span className="text-zinc-500">$</span>
      <span>{cmd}</span>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy command"
        className="rounded-md bg-zinc-800 p-1 text-zinc-200 hover:bg-zinc-700"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
