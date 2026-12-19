"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";

export interface TransferDualListProps {
  className?: string;
}

const INITIAL_AVAILABLE = ["Analytics", "Audit Logs", "SSO SAML", "Webhooks", "Billing API", "Edge Cache"];

export function TransferDualList({ className = "" }: TransferDualListProps) {
  const [available, setAvailable] = useState<string[]>(INITIAL_AVAILABLE.slice(0, 4));
  const [assigned, setAssigned] = useState<string[]>(INITIAL_AVAILABLE.slice(4));
  const [query, setQuery] = useState("");

  const moveRight = (item: string) => {
    setAvailable((prev) => prev.filter((x) => x !== item));
    setAssigned((prev) => [...prev, item]);
  };

  const moveLeft = (item: string) => {
    setAssigned((prev) => prev.filter((x) => x !== item));
    setAvailable((prev) => [...prev, item]);
  };

  const q = query.trim().toLowerCase();

  return (
    <div
      className={`w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter capabilities..."
          className="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-3 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-zinc-200 p-2.5 dark:border-zinc-800">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-zinc-500">
            <span>Available</span>
            <span>{available.length}</span>
          </div>
          <div className="space-y-1">
            {available
              .filter((x) => x.toLowerCase().includes(q))
              .map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => moveRight(item)}
                  className="flex w-full items-center justify-between rounded-lg bg-zinc-50 px-2.5 py-1.5 text-left hover:bg-indigo-500/10 dark:bg-zinc-900"
                >
                  <span>{item}</span>
                  <ArrowRight className="h-3 w-3 text-zinc-400" />
                </button>
              ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 p-2.5 dark:border-zinc-800">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-zinc-500">
            <span>Assigned</span>
            <span>{assigned.length}</span>
          </div>
          <div className="space-y-1">
            {assigned
              .filter((x) => x.toLowerCase().includes(q))
              .map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => moveLeft(item)}
                  className="flex w-full items-center justify-between rounded-lg bg-indigo-500/10 px-2.5 py-1.5 text-left text-indigo-700 hover:bg-indigo-500/20 dark:text-indigo-300"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>{item}</span>
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
