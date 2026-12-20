"use client";

import React, { useState } from "react";
import { Sliders, Sparkles } from "lucide-react";

export type AiSystemPromptEditorBlockVariant = "Editor" | "Compact";

export interface AiSystemPromptEditorBlockProps {
  variant?: AiSystemPromptEditorBlockVariant;
  className?: string;
}

export function AiSystemPromptEditorBlock({
  variant = "Editor",
  className = "",
}: AiSystemPromptEditorBlockProps) {
  const [prompt, setPrompt] = useState(
    "You are a senior React and Tailwind CSS engineer. Return accessible, standalone TypeScript components."
  );
  const [temp, setTemp] = useState(0.3);
  const [saved, setSaved] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Sparkles className="h-4 w-4 text-violet-500" />
          System Instruction ({variant})
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
          <Sliders className="h-3 w-3" />
          temp {temp.toFixed(1)}
        </span>
      </div>

      <textarea
        rows={3}
        value={prompt}
        onChange={(e) => {
          setPrompt(e.target.value);
          setSaved(false);
        }}
        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs outline-none focus:border-violet-500 dark:border-zinc-800 dark:bg-zinc-900"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <input
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          className="w-40 accent-violet-500"
        />
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="rounded-lg bg-violet-600 px-3.5 py-1.5 font-semibold text-white hover:bg-violet-500"
        >
          {saved ? "Saved Preset" : "Save System Prompt"}
        </button>
      </div>
    </div>
  );
}
