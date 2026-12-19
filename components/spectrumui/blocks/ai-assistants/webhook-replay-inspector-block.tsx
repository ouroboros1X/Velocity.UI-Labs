"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCw, Webhook, XCircle } from "lucide-react";

export type WebhookReplayInspectorBlockVariant = "Inspector" | "Compact";

export interface WebhookReplayInspectorBlockProps {
  variant?: WebhookReplayInspectorBlockVariant;
  className?: string;
}

const INITIAL_DELIVERIES = [
  {
    id: "wh_1",
    event: "invoice.payment_failed",
    endpoint: "https://hooks.acme.io/billing",
    status: 502,
    payload: '{ "event": "invoice.payment_failed", "invoiceId": "in_9012" }',
  },
  {
    id: "wh_2",
    event: "member.invited",
    endpoint: "https://hooks.acme.io/audit",
    status: 200,
    payload: '{ "event": "member.invited", "email": "sofia@acme.io" }',
  },
];

export function WebhookReplayInspectorBlock({
  variant = "Inspector",
  className = "",
}: WebhookReplayInspectorBlockProps) {
  const [deliveries, setDeliveries] = useState(INITIAL_DELIVERIES);
  const [selectedId, setSelectedId] = useState(INITIAL_DELIVERIES[0].id);

  const active = deliveries.find((d) => d.id === selectedId) ?? deliveries[0];

  const replaySelected = () => {
    setDeliveries((prev) =>
      prev.map((d) => (d.id === active.id ? { ...d, status: 200 } : d))
    );
  };

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Webhook className="h-4 w-4 text-violet-500" />
          <span>Webhook Delivery Replay ({variant})</span>
        </div>
        <button
          type="button"
          onClick={replaySelected}
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
        >
          <RotateCw className="h-3.5 w-3.5" />
          Replay Event
        </button>
      </div>

      <div className="grid md:grid-cols-5">
        <div className="space-y-2 border-b border-zinc-200 p-3 md:col-span-2 md:border-b-0 md:border-r dark:border-zinc-800">
          {deliveries.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedId(d.id)}
              className={`flex w-full items-center justify-between rounded-xl border p-2.5 text-left text-xs transition ${
                d.id === active.id
                  ? "border-violet-500 bg-violet-500/10"
                  : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
              }`}
            >
              <div className="min-w-0">
                <div className="truncate font-mono font-semibold">{d.event}</div>
                <div className="truncate text-[11px] text-zinc-500">{d.endpoint}</div>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  d.status === 200
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                }`}
              >
                {d.status === 200 ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                {d.status}
              </span>
            </button>
          ))}
        </div>

        <div className="bg-zinc-950 p-4 text-zinc-100 md:col-span-3">
          <div className="text-[11px] text-zinc-400">Payload Body</div>
          <pre className="mt-2 overflow-x-auto rounded-lg bg-zinc-900 p-3 font-mono text-xs text-emerald-300">
            {active.payload}
          </pre>
        </div>
      </div>
    </div>
  );
}
