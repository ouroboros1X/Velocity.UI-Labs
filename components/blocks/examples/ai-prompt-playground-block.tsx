"use client";

import React, { useState } from "react";
import { Play, Sparkles } from "lucide-react";

export function AiPromptPlaygroundBlock({ variant = "Playground" }: { variant?: string }) {
  const [model, setModel] = useState("velocity-2.5-pro");
  const [temp, setTemp] = useState(0.4);
  const [prompt, setPrompt] = useState("Summarize accessibility checklist for a combobox.");
  const [runs, setRuns] = useState(1);

  return (
    <div className="w-full max-w-xl space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          <Sparkles className="h-4 w-4 text-indigo-500" />
          Prompt Playground ({variant})
        </span>
        <div className="flex items-center gap-2">
          <select
            aria-label="Model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[11px] dark:border-zinc-800 dark:bg-zinc-900"
          >
            <option value="velocity-2.5-pro">velocity-2.5-pro</option>
            <option value="velocity-2.5-flash">velocity-2.5-flash</option>
          </select>
          <span className="font-mono text-[11px] text-zinc-500">temp {temp}</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            aria-label="Temperature"
            className="w-16 accent-indigo-500"
          />
        </div>
      </div>

      <textarea
        rows={2}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-zinc-900 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
      />

      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span>{model} · run #{runs}</span>
          <span>142ms</span>
        </div>
        <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
          Use role=&quot;combobox&quot;, aria-expanded, ArrowUp/ArrowDown option focus tracking, and Escape dismissal for predictable keyboard navigation.
        </p>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setRuns((r) => r + 1)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 font-semibold text-white hover:bg-indigo-500"
        >
          <Play className="h-3.5 w-3.5" />
          Run prompt
        </button>
      </div>
    </div>
  );
}

export function Demo({ variant = "Playground" }: { variant?: string }) {
  return <AiPromptPlaygroundBlock variant={variant} />;
}

export default Demo;
