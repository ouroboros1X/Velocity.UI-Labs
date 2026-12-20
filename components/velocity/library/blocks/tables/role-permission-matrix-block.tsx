"use client";

import React, { useMemo, useState } from "react";
import { Check, Lock, RotateCcw, Search, Shield, ShieldCheck } from "lucide-react";

export type RolePermissionMatrixBlockVariant = "Default" | "Compact";

export interface RolePermissionMatrixBlockProps {
  variant?: RolePermissionMatrixBlockVariant;
  className?: string;
}

type RoleKey = "owner" | "admin" | "developer" | "viewer";

interface PermissionRow {
  id: string;
  scope: string;
  resource: string;
  description: string;
  critical?: boolean;
  defaults: Record<RoleKey, boolean>;
}

const ROLES: { key: RoleKey; label: string; badge: string }[] = [
  { key: "owner", label: "Owner", badge: "Full" },
  { key: "admin", label: "Admin", badge: "Ops" },
  { key: "developer", label: "Developer", badge: "Build" },
  { key: "viewer", label: "Viewer", badge: "Read" },
];

const INITIAL_PERMISSIONS: PermissionRow[] = [
  {
    id: "billing-manage",
    scope: "Billing",
    resource: "billing:invoices:write",
    description: "Update payment methods, seats, and subscription tiers",
    critical: true,
    defaults: { owner: true, admin: true, developer: false, viewer: false },
  },
  {
    id: "api-keys-rotate",
    scope: "Security",
    resource: "tokens:secret:rotate",
    description: "Create, revoke, and rotate production API credentials",
    critical: true,
    defaults: { owner: true, admin: true, developer: true, viewer: false },
  },
  {
    id: "deploy-prod",
    scope: "Deployments",
    resource: "releases:production:promote",
    description: "Promote staging builds to production edge clusters",
    defaults: { owner: true, admin: true, developer: true, viewer: false },
  },
  {
    id: "audit-export",
    scope: "Compliance",
    resource: "audit:logs:export",
    description: "Download signed SOC2 activity logs in JSON or CSV",
    defaults: { owner: true, admin: true, developer: false, viewer: true },
  },
  {
    id: "members-invite",
    scope: "Team",
    resource: "org:members:invite",
    description: "Send workspace invitations and assign project groups",
    defaults: { owner: true, admin: true, developer: false, viewer: false },
  },
  {
    id: "telemetry-read",
    scope: "Observability",
    resource: "metrics:traces:read",
    description: "Inspect live request traces, latency histograms, and alerts",
    defaults: { owner: true, admin: true, developer: true, viewer: true },
  },
];

export function RolePermissionMatrixBlock({
  variant = "Default",
  className = "",
}: RolePermissionMatrixBlockProps) {
  const [query, setQuery] = useState("");
  const [scopeFilter, setScopeFilter] = useState<string>("All");
  const [matrix, setMatrix] = useState<Record<string, Record<RoleKey, boolean>>>(() => {
    const initial: Record<string, Record<RoleKey, boolean>> = {};
    for (const row of INITIAL_PERMISSIONS) {
      initial[row.id] = { ...row.defaults };
    }
    return initial;
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const scopes = useMemo(
    () => ["All", ...Array.from(new Set(INITIAL_PERMISSIONS.map((p) => p.scope)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INITIAL_PERMISSIONS.filter((row) => {
      const matchesScope = scopeFilter === "All" || row.scope === scopeFilter;
      const matchesQuery =
        !q ||
        row.resource.toLowerCase().includes(q) ||
        row.description.toLowerCase().includes(q) ||
        row.scope.toLowerCase().includes(q);
      return matchesScope && matchesQuery;
    });
  }, [query, scopeFilter]);

  const dirtyCount = useMemo(() => {
    let count = 0;
    for (const row of INITIAL_PERMISSIONS) {
      for (const role of ROLES) {
        if (matrix[row.id]?.[role.key] !== row.defaults[role.key]) {
          count += 1;
        }
      }
    }
    return count;
  }, [matrix]);

  const toggleCell = (permId: string, role: RoleKey) => {
    if (role === "owner") return;
    setSavedNotice(false);
    setMatrix((prev) => ({
      ...prev,
      [permId]: {
        ...prev[permId],
        [role]: !prev[permId]?.[role],
      },
    }));
  };

  const resetAll = () => {
    const reset: Record<string, Record<RoleKey, boolean>> = {};
    for (const row of INITIAL_PERMISSIONS) {
      reset[row.id] = { ...row.defaults };
    }
    setMatrix(reset);
    setSavedNotice(false);
  };

  const compact = variant === "Compact";

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-col gap-3 border-b border-zinc-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Role Permission Matrix</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              RBAC policy grid · Owner lock enforced
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter scope or resource..."
              className="h-8 w-44 rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-2.5 text-xs outline-none transition focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
          </div>
          <button
            type="button"
            onClick={resetAll}
            disabled={dirtyCount === 0}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setSavedNotice(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            <Shield className="h-3.5 w-3.5" />
            {savedNotice ? "Policy Saved" : dirtyCount > 0 ? `Apply (${dirtyCount})` : "Save Policy"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-200 px-4 py-2.5 dark:border-zinc-800">
        {scopes.map((scope) => (
          <button
            key={scope}
            type="button"
            onClick={() => setScopeFilter(scope)}
            className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
              scopeFilter === scope
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
            }`}
          >
            {scope}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-900/50">
              <th className="px-4 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                Permission Scope
              </th>
              {ROLES.map((role) => (
                <th key={role.key} className="px-3 py-2.5 text-center font-semibold">
                  <div className="inline-flex flex-col items-center gap-0.5">
                    <span>{role.label}</span>
                    <span className="rounded bg-zinc-200/70 px-1.5 py-0.5 text-[10px] font-normal text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                      {role.badge}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {filtered.map((row) => (
              <tr key={row.id} className="transition hover:bg-zinc-50/80 dark:hover:bg-zinc-900/40">
                <td className={compact ? "px-4 py-2" : "px-4 py-3"}>
                  <div className="flex items-center gap-2">
                    <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                      {row.resource}
                    </code>
                    {row.critical && (
                      <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                        Sensitive
                      </span>
                    )}
                  </div>
                  {!compact && (
                    <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {row.description}
                    </p>
                  )}
                </td>
                {ROLES.map((role) => {
                  const enabled = Boolean(matrix[row.id]?.[role.key]);
                  const locked = role.key === "owner";
                  return (
                    <td key={role.key} className="px-3 py-2 text-center">
                      <button
                        type="button"
                        aria-label={`${row.resource} for ${role.label}`}
                        aria-pressed={enabled}
                        disabled={locked}
                        onClick={() => toggleCell(row.id, role.key)}
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                          enabled
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "border-zinc-200 bg-white text-zinc-400 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                        } ${locked ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
                      >
                        {locked ? (
                          <Lock className="h-3.5 w-3.5" />
                        ) : enabled ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
