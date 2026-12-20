"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export type CodeSnippetTabsBlockVariant = "SDK" | "CLI";

export interface CodeSnippetTabsBlockProps {
  variant?: CodeSnippetTabsBlockVariant;
  className?: string;
}

const SNIPPETS = {
  TypeScript: `type VelocityEvent = { name: string; timestamp: number };\nconst event: VelocityEvent = { name: "page_view", timestamp: Date.now() };`,
  Python: `from velocity_ui import Client\nclient = Client(api_key="vel_live_98a7")`,
  cURL: `curl https://api.velocityui.dev/v1/registry \\\n  -H "Authorization: Bearer vel_live_98a7"`,
} as const;

type Lang = keyof typeof SNIPPETS;

export function CodeSnippetTabsBlock({
  variant = "SDK",
  className = "",
}: CodeSnippetTabsBlockProps) {
  const [lang, setLang] = useState<Lang>("TypeScript");
  const [copied, setCopied] = useState(false);

  const code = SNIPPETS[lang];

  const copyCode = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-zinc-100 shadow-sm dark:border-zinc-800 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs font-semibold">{variant} Quickstart</span>
          <div className="ml-2 flex gap-1">
            {(Object.keys(SNIPPETS) as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                  lang === l ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1 rounded-md border border-zinc-700 px-2 py-1 text-[11px] text-zinc-200 hover:bg-zinc-800"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-200">
        {code}
      </pre>
    </div>
  );
}
