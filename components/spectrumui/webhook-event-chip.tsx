"use client";

import React, { useState } from "react";
import { Webhook } from "lucide-react";

export interface WebhookEventChipProps {
  className?: string;
}

const TOPICS = [
  { topic: "payment.succeeded", preview: '{ "amount": 2900, "currency": "usd" }' },
  { topic: "user.created", preview: '{ "userId": "usr_412", "plan": "pro" }' },
  { topic: "deploy.ready", preview: '{ "region": "iad1", "durationMs": 4120 }' },
] as const;

export function WebhookEventChip({ className = "" }: WebhookEventChipProps) {
  const [idx, setIdx] = useState(0);
  const current = TOPICS[idx];

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-1.5 pb-2.5">
        <Webhook className="mr-1 h-3.5 w-3.5 text-violet-500" />
        {TOPICS.map((t, i) => (
          <button
            key={t.topic}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
              idx === i
                ? "bg-violet-600 text-white"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {t.topic}
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-zinc-950 px-3 py-2 font-mono text-[11px] text-violet-200">
        {current.preview}
      </div>
    </div>
  );
}
