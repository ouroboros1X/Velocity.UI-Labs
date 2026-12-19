"use client";

import React, { useState } from "react";
import { MessageSquareHeart, Send } from "lucide-react";

export type CustomerNpsSurveyBlockVariant = "Standard" | "Compact";

export interface CustomerNpsSurveyBlockProps {
  variant?: CustomerNpsSurveyBlockVariant;
  className?: string;
}

export function CustomerNpsSurveyBlock({
  variant = "Standard",
  className = "",
}: CustomerNpsSurveyBlockProps) {
  const [score, setScore] = useState<number>(9);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const segment = score >= 9 ? "Promoter" : score >= 7 ? "Passive" : "Detractor";

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <MessageSquareHeart className="h-4 w-4 text-rose-500" />
          <span>How likely are you to recommend Velocity UI?</span>
        </div>
        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-medium dark:bg-zinc-900">
          {segment} · {variant}
        </span>
      </div>

      <div className="grid grid-cols-11 gap-1.5">
        {Array.from({ length: 11 }).map((_, n) => (
          <button
            key={n}
            type="button"
            onClick={() => {
              setScore(n);
              setSubmitted(false);
            }}
            className={`h-9 rounded-lg border text-xs font-semibold transition ${
              score === n
                ? "border-rose-500 bg-rose-500 text-white"
                : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional feedback..."
          className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs outline-none focus:border-rose-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 text-xs font-semibold text-white dark:bg-rose-500 dark:text-white"
        >
          <Send className="h-3.5 w-3.5" />
          {submitted ? "Thanks!" : "Submit"}
        </button>
      </div>
    </div>
  );
}
