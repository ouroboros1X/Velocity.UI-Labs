"use client";

import React, { useState } from "react";
import { Webhook } from "lucide-react";

export type StripeWebhookEventsBlockVariant = "Stream" | "Compact";

export interface StripeWebhookEventsBlockProps {
  variant?: StripeWebhookEventsBlockVariant;
  className?: string;
}

const EVENTS = [
  { id: "evt_1", type: "checkout.session.completed", amount: "$290.00", time: "2m ago" },
  { id: "evt_2", type: "invoice.paid", amount: "$49.00", time: "14m ago" },
  { id: "evt_3", type: "customer.subscription.updated", amount: "Pro (10 seats)", time: "1h ago" },
];

export function StripeWebhookEventsBlock({
  variant = "Stream",
  className = "",
}: StripeWebhookEventsBlockProps) {
  const [selectedId, setSelectedId] = useState(EVENTS[0].id);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3.5 text-sm font-semibold">
        <Webhook className="h-4 w-4 text-indigo-500" />
        <span>Billing Webhook Stream ({variant})</span>
      </div>

      <div className="space-y-2">
        {EVENTS.map((ev) => (
          <button
            key={ev.id}
            type="button"
            onClick={() => setSelectedId(ev.id)}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
              selectedId === ev.id
                ? "border-indigo-500 bg-indigo-500/10"
                : "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900"
            }`}
          >
            <div>
              <code className="font-mono font-semibold">{ev.type}</code>
              <div className="text-[11px] text-zinc-500">{ev.time}</div>
            </div>
            <span className="font-mono font-semibold">{ev.amount}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
