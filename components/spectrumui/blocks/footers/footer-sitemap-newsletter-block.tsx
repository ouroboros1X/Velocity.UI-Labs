"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export type FooterSitemapNewsletterBlockVariant = "Full" | "Compact";

export interface FooterSitemapNewsletterBlockProps {
  variant?: FooterSitemapNewsletterBlockVariant;
  className?: string;
}

const COLUMNS = [
  { heading: "Product", links: ["Components", "Blocks", "Templates", "Changelog"] },
  { heading: "Developers", links: ["Documentation", "CLI", "MCP Server", "Registry"] },
  { heading: "Company", links: ["About", "Security", "License", "Contact"] },
];

export function FooterSitemapNewsletterBlock({
  variant = "Full",
  className = "",
}: FooterSitemapNewsletterBlockProps) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setJoined(true);
  };

  return (
    <footer
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="text-sm font-bold">Velocity UI</div>
          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            Production React & Tailwind components ({variant} footer).
          </p>
          {joined ? (
            <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Subscribed {email}
            </div>
          ) : (
            <form onSubmit={submit} className="mt-3 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs outline-none dark:border-zinc-800 dark:bg-zinc-900"
              />
              <button
                type="submit"
                className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
              >
                <Send className="h-3 w-3" />
                Join
              </button>
            </form>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 lg:col-span-3">
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <div className="text-xs font-semibold">{col.heading}</div>
              <ul className="mt-2 space-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                {col.links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
