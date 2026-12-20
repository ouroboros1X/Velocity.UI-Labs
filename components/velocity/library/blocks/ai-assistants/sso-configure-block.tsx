"use client";

import React, { useState } from "react";
import { CheckCircle2, Copy, KeyRound, ShieldAlert, Terminal } from "lucide-react";

export type SsoConfigureBlockVariant = "SAML" | "OIDC";

export interface SsoConfigureBlockProps {
  variant?: SsoConfigureBlockVariant;
  className?: string;
}

const PROVIDERS = [
  { id: "okta", name: "Okta Workforce", protocol: "SAML 2.0", acsPath: "/auth/saml/okta/callback" },
  { id: "entra", name: "Microsoft Entra ID", protocol: "OIDC", acsPath: "/auth/oidc/entra/callback" },
  { id: "google", name: "Google Workspace", protocol: "SAML 2.0", acsPath: "/auth/saml/google/callback" },
];

export function SsoConfigureBlock({
  variant = "SAML",
  className = "",
}: SsoConfigureBlockProps) {
  const [providerId, setProviderId] = useState(variant === "OIDC" ? "entra" : "okta");
  const [domain, setDomain] = useState("acme-corp.io");
  const [issuerUrl, setIssuerUrl] = useState("https://idp.acme-corp.io/app/exk92a1/sso/saml");
  const [enforceSso, setEnforceSso] = useState(true);
  const [jitProvisioning, setJitProvisioning] = useState(true);
  const [testState, setTestState] = useState<"idle" | "testing" | "verified">("idle");
  const [copied, setCopied] = useState(false);

  const selected = PROVIDERS.find((p) => p.id === providerId) ?? PROVIDERS[0];
  const acsUrl = `https://app.velocityui.dev${selected.acsPath}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(acsUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const runHandshake = () => {
    setTestState("testing");
    setTimeout(() => setTestState("verified"), 450);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-col gap-3 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <KeyRound className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Enterprise SSO Configuration</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Bind SAML 2.0 or OIDC identity providers to verified domains
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900">
          <span
            className={`h-2 w-2 rounded-full ${
              testState === "verified" ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {testState === "verified" ? "Metadata Verified" : selected.protocol}
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {PROVIDERS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setProviderId(p.id);
              setTestState("idle");
            }}
            className={`rounded-xl border p-3 text-left transition ${
              providerId === p.id
                ? "border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/30"
                : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
            }`}
          >
            <div className="text-xs font-semibold">{p.name}</div>
            <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">{p.protocol}</div>
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">Verified Domain</span>
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </label>
        <label className="block text-xs">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">IdP Issuer / Discovery URL</span>
          <input
            type="text"
            value={issuerUrl}
            onChange={(e) => setIssuerUrl(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-[11px] outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </label>
      </div>

      <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          <span>ACS Callback Endpoint</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
          >
            <Copy className="h-3 w-3" />
            {copied ? "Copied" : "Copy URL"}
          </button>
        </div>
        <code className="mt-1 block truncate font-mono text-xs text-zinc-800 dark:text-zinc-200">
          {acsUrl}
        </code>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setEnforceSso((v) => !v)}
          className="flex items-center justify-between rounded-xl border border-zinc-200 px-3 py-2.5 text-left text-xs dark:border-zinc-800"
        >
          <div>
            <div className="font-medium">Enforce SAML/OIDC Login</div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Disable password fallback for @{domain}
            </div>
          </div>
          <span
            className={`h-5 w-9 rounded-full p-0.5 transition ${
              enforceSso ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-700"
            }`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white transition ${
                enforceSso ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>

        <button
          type="button"
          onClick={() => setJitProvisioning((v) => !v)}
          className="flex items-center justify-between rounded-xl border border-zinc-200 px-3 py-2.5 text-left text-xs dark:border-zinc-800"
        >
          <div>
            <div className="font-medium">JIT Group Provisioning</div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Auto-map IdP claims to workspace roles
            </div>
          </div>
          <span
            className={`h-5 w-9 rounded-full p-0.5 transition ${
              jitProvisioning ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-700"
            }`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white transition ${
                jitProvisioning ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 pt-3.5 dark:border-zinc-800">
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          {testState === "verified" ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Assertion signature validated for {selected.name}</span>
            </>
          ) : (
            <>
              <ShieldAlert className="h-4 w-4 text-amber-500" />
              <span>Run handshake test before enforcing domain lock</span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={runHandshake}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-500"
        >
          <Terminal className="h-3.5 w-3.5" />
          {testState === "testing" ? "Testing..." : "Test Connection"}
        </button>
      </div>
    </div>
  );
}
