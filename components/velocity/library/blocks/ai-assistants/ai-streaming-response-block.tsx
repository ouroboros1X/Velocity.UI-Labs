"use client";

import React, { useState } from "react";
import { RotateCw, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";

export type AiStreamingResponseBlockVariant = "Card" | "Compact";

export interface AiStreamingResponseBlockProps {
  variant?: AiStreamingResponseBlockVariant;
  className?: string;
}

export function AiStreamingResponseBlock({
  variant = "Card",
  className = "",
}: AiStreamingResponseBlockProps) {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [replays, setReplays] = useState(1);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-2 font-semibold">
          <Sparkles className="h-4 w-4 text-violet-500" />
          Velocity-Pro ({variant})
        </span>
        <span className="font-mono text-[11px] text-zinc-500">412ms · 128 tokens</span>
      </div>

      <p className="rounded-xl bg-zinc-50 p-3.5 leading-relaxed text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
        Your edge middleware routes requests across 14 regions with automatic stale-while-revalidate caching and signed HMAC webhook verification.
      </p>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setVote("up")}
            aria-label="Helpful"
            className={`rounded-lg border p-1.5 ${
              vote === "up" ? "border-emerald-500 text-emerald-500" : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setVote("down")}
            aria-label="Not helpful"
            className={`rounded-lg border p-1.5 ${
              vote === "down" ? "border-rose-500 text-rose-500" : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <ThumbsDown className="h-3.5 w-3.5" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => setReplays((r) => r + 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
        >
          <RotateCw className="h-3 w-3" />
          Regenerate #{replays}
        </button>
      </div>
    </div>
  );
}
