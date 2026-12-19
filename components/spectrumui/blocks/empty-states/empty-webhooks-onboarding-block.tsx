"use client";

import React, { useState } from "react";
import { Plus, Webhook } from "lucide-react";

export type EmptyWebhooksOnboardingBlockVariant = "Guided" | "Compact";

export interface EmptyWebhooksOnboardingBlockProps {
  variant?: EmptyWebhooksOnboardingBlockVariant;
  className?: string;
}

export function EmptyWebhooksOnboardingBlock({
  variant = "Guided",
  className = "",
}: EmptyWebhooksOnboardingBlockProps) {
  const [url, setUrl] = useState("https://api.example.com/webhooks/velocity");
  const [created, setCreated] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">
        <Webhook className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold">No Webhook Endpoints ({variant})</h3>
      <p className="mt-1 text-zinc-500 dark:text-zinc-400">
        Receive signed real-time JSON events when deployments or billing state change.
      </p>

      <div className="mx-auto mt-4 flex max-w-md gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            setCreated(false);
          }}
          className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-[11px] outline-none dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="button"
          onClick={() => setCreated(true)}
          className="inline-flex h-9 items-center gap-1 rounded-lg bg-violet-600 px-3.5 font-semibold text-white hover:bg-violet-500"
        >
          <Plus className="h-3.5 w-3.5" />
          {created ? "Added" : "Add Endpoint"}
        </button>
      </div>
    </div>
  );
}
