"use client";

import React, { useState } from "react";
import { BarChart2, CheckCircle2 } from "lucide-react";

export type EmptyAnalyticsConnectBlockVariant = "SDK" | "Minimal";

export interface EmptyAnalyticsConnectBlockProps {
  variant?: EmptyAnalyticsConnectBlockVariant;
  className?: string;
}

const SNIPPETS = {
  "Next.js": `"use client";
import { useEffect } from "react";
export default function Analytics() {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("velocity:analytics", {
      detail: { event: "page_view", path: location.pathname }
    }));
  }, []);
  return null;
}`,
  Vite: `window.dispatchEvent(new CustomEvent("velocity:analytics", {
  detail: { event: "page_view", path: location.pathname }
}));`,
} as const;

export function EmptyAnalyticsConnectBlock({
  variant = "SDK",
  className = "",
}: EmptyAnalyticsConnectBlockProps) {
  const [fw, setFw] = useState<"Next.js" | "Vite">("Next.js");
  const [verified, setVerified] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-dashed border-zinc-300 bg-white p-5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <BarChart2 className="h-4 w-4 text-sky-500" />
          Connect Telemetry ({variant})
        </span>
        <div className="flex gap-1">
          {(["Next.js", "Vite"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFw(k)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                fw === k
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <pre className="overflow-x-auto rounded-xl bg-zinc-950 p-3 font-mono text-[11px] text-sky-200">
        {SNIPPETS[fw]}
      </pre>

      <button
        type="button"
        onClick={() => setVerified(true)}
        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 font-semibold text-white hover:bg-sky-500"
      >
        {verified && <CheckCircle2 className="h-3.5 w-3.5" />}
        {verified ? "First Event Received" : "Listen for Events"}
      </button>
    </div>
  );
}
