"use client";

import React, { useState } from "react";
import { Check, Copy, Play, Server } from "lucide-react";

export type ApiEndpointPlaygroundBlockVariant = "REST" | "Streaming";

export interface ApiEndpointPlaygroundBlockProps {
  variant?: ApiEndpointPlaygroundBlockVariant;
  className?: string;
}

const ENDPOINTS = [
  {
    id: "list-components",
    method: "GET" as const,
    path: "/v1/registry/components?limit=12",
    status: 200,
    latencyMs: 38,
    response: `{
  "total": 419,
  "items": [
    { "slug": "cron-schedule-builder", "category": "Forms" },
    { "slug": "jwt-token-decoder", "category": "Developer" }
  ]
}`,
  },
  {
    id: "create-token",
    method: "POST" as const,
    path: "/v1/auth/tokens",
    status: 201,
    latencyMs: 64,
    response: `{
  "id": "tok_9f82a1c4",
  "scope": ["registry:read", "mcp:discover"],
  "expiresAt": "2027-01-15T00:00:00Z"
}`,
  },
  {
    id: "revoke-session",
    method: "DELETE" as const,
    path: "/v1/sessions/sess_441b",
    status: 204,
    latencyMs: 29,
    response: `{ "revoked": true, "sessionId": "sess_441b" }`,
  },
];

export function ApiEndpointPlaygroundBlock({
  variant = "REST",
  className = "",
}: ApiEndpointPlaygroundBlockProps) {
  const [selectedId, setSelectedId] = useState(ENDPOINTS[0].id);
  const [bearerToken, setBearerToken] = useState("vel_live_98a7c4e102");
  const [lastRun, setLastRun] = useState<{ status: number; latencyMs: number; body: string } | null>(
    () => ({
      status: ENDPOINTS[0].status,
      latencyMs: ENDPOINTS[0].latencyMs,
      body: ENDPOINTS[0].response,
    })
  );
  const [copied, setCopied] = useState(false);

  const endpoint = ENDPOINTS.find((e) => e.id === selectedId) ?? ENDPOINTS[0];

  const sendRequest = () => {
    setLastRun({
      status: endpoint.status,
      latencyMs: endpoint.latencyMs,
      body: endpoint.response,
    });
  };

  const copyCurl = () => {
    const cmd = `curl -X ${endpoint.method} "https://api.velocityui.dev${endpoint.path}" -H "Authorization: Bearer ${bearerToken}"`;
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Server className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">API Endpoint Playground</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {variant} runner · Live cURL + JSON response preview
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={copyCurl}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied cURL" : "Copy cURL"}
        </button>
      </div>

      <div className="grid lg:grid-cols-5">
        <div className="space-y-2 border-b border-zinc-200 p-4 lg:col-span-2 lg:border-b-0 lg:border-r dark:border-zinc-800">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Endpoints
          </div>
          {ENDPOINTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedId(item.id);
                setLastRun({ status: item.status, latencyMs: item.latencyMs, body: item.response });
              }}
              className={`flex w-full items-center gap-2 rounded-xl border p-2.5 text-left text-xs transition ${
                item.id === endpoint.id
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
              }`}
            >
              <span
                className={`w-14 shrink-0 rounded px-1.5 py-0.5 text-center font-mono text-[10px] font-bold ${
                  item.method === "GET"
                    ? "bg-sky-500/15 text-sky-600 dark:text-sky-400"
                    : item.method === "POST"
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                }`}
              >
                {item.method}
              </span>
              <span className="truncate font-mono text-[11px]">{item.path}</span>
            </button>
          ))}

          <label className="block pt-2 text-xs">
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              Bearer Token
            </span>
            <input
              type="text"
              value={bearerToken}
              onChange={(e) => setBearerToken(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] outline-none focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between bg-zinc-950 p-4 text-zinc-100 lg:col-span-3">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-300">
                  {lastRun?.status ?? endpoint.status} OK
                </span>
                <span className="text-zinc-400">{lastRun?.latencyMs ?? endpoint.latencyMs}ms</span>
              </div>
              <button
                type="button"
                onClick={sendRequest}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
              >
                <Play className="h-3.5 w-3.5" />
                Send Request
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900 p-3 font-mono text-[11px] leading-relaxed text-emerald-200">
              {lastRun?.body ?? endpoint.response}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
