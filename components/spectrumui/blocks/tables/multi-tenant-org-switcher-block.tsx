"use client";

import React, { useMemo, useState } from "react";
import { Building2, Check, Plus, Search } from "lucide-react";

export type MultiTenantOrgSwitcherBlockVariant = "List" | "Compact";

export interface MultiTenantOrgSwitcherBlockProps {
  variant?: MultiTenantOrgSwitcherBlockVariant;
  className?: string;
}

const INITIAL_ORGS = [
  { id: "org-1", name: "Velocity Core", plan: "Enterprise", role: "Owner", members: 34 },
  { id: "org-2", name: "Northstar Labs", plan: "Pro", role: "Admin", members: 12 },
  { id: "org-3", name: "Sandbox Staging", plan: "Free", role: "Member", members: 4 },
];

export function MultiTenantOrgSwitcherBlock({
  variant = "List",
  className = "",
}: MultiTenantOrgSwitcherBlockProps) {
  const [orgs, setOrgs] = useState(INITIAL_ORGS);
  const [activeId, setActiveId] = useState(INITIAL_ORGS[0].id);
  const [query, setQuery] = useState("");
  const [newName, setNewName] = useState("");

  const filtered = useMemo(
    () => orgs.filter((o) => o.name.toLowerCase().includes(query.trim().toLowerCase())),
    [orgs, query]
  );

  const createOrg = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newName.trim();
    if (!clean) return;
    const created = { id: `org-${Date.now()}`, name: clean, plan: "Pro", role: "Owner", members: 1 };
    setOrgs((prev) => [created, ...prev]);
    setActiveId(created.id);
    setNewName("");
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3.5 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Workspace Switcher</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {orgs.length} organizations · {variant} mode
            </p>
          </div>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find organization..."
            className="h-8 w-44 rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-2.5 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {filtered.map((org) => {
          const active = org.id === activeId;
          return (
            <button
              key={org.id}
              type="button"
              onClick={() => setActiveId(org.id)}
              className={`flex w-full items-center justify-between rounded-xl border px-3.5 ${
                variant === "Compact" ? "py-2" : "py-3"
              } text-left transition ${
                active
                  ? "border-indigo-500 bg-indigo-500/10"
                  : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/60"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span>{org.name}</span>
                  <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
                    {org.plan}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                  Role: {org.role} · {org.members} members
                </div>
              </div>
              {active && <Check className="h-4 w-4 text-indigo-500" />}
            </button>
          );
        })}
      </div>

      <form onSubmit={createOrg} className="mt-4 flex gap-2 border-t border-zinc-200 pt-3.5 dark:border-zinc-800">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New workspace name..."
          className="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
        >
          <Plus className="h-3.5 w-3.5" />
          Create
        </button>
      </form>
    </div>
  );
}
