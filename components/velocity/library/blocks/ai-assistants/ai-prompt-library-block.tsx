"use client";

import React, { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";

export type AiPromptLibraryBlockVariant = "Studio" | "Compact";

export interface AiPromptLibraryBlockProps {
  variant?: AiPromptLibraryBlockVariant;
  className?: string;
}

const TEMPLATES = [
  {
    id: "pr-review",
    name: "PR Architecture Review",
    template: "Review this {{topic}} change with a {{tone}} tone and list concrete edge cases.",
  },
  {
    id: "release-notes",
    name: "Changelog Writer",
    template: "Summarize {{topic}} improvements for developers in a {{tone}} voice.",
  },
];

export function AiPromptLibraryBlock({
  variant = "Studio",
  className = "",
}: AiPromptLibraryBlockProps) {
  const [selectedId, setSelectedId] = useState(TEMPLATES[0].id);
  const [topic, setTopic] = useState("WebSocket reconnection");
  const [tone, setTone] = useState("concise");
  const [copied, setCopied] = useState(false);

  const active = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];
  const rendered = active.template.replace("{{topic}}", topic).replace("{{tone}}", tone);

  const copyPrompt = () => {
    navigator.clipboard?.writeText(rendered).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Sparkles className="h-4 w-4 text-fuchsia-500" />
          <span>AI Prompt Template Studio ({variant})</span>
        </div>
        <div className="flex gap-1.5">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                t.id === active.id
                  ? "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs">
          <span className="text-[11px] text-zinc-500">{"{{topic}}"}</span>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1 h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs outline-none focus:border-fuchsia-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[11px] text-zinc-500">{"{{tone}}"}</span>
          <input
            type="text"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="mt-1 h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs outline-none focus:border-fuchsia-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </label>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-xs leading-relaxed">{rendered}</p>
        <button
          type="button"
          onClick={copyPrompt}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
