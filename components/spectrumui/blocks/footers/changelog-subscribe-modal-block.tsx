"use client";

import React, { useState } from "react";
import { Check, Rss, Send } from "lucide-react";

export type ChangelogSubscribeModalBlockVariant = "Email" | "RSS";

export interface ChangelogSubscribeModalBlockProps {
  variant?: ChangelogSubscribeModalBlockVariant;
  className?: string;
}

export function ChangelogSubscribeModalBlock({
  variant = "Email",
  className = "",
}: ChangelogSubscribeModalBlockProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [copiedRss, setCopiedRss] = useState(false);

  const copyRss = () => {
    navigator.clipboard?.writeText("https://velocityui.dev/changelog.xml").catch(() => {});
    setCopiedRss(true);
    setTimeout(() => setCopiedRss(false), 1400);
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <h3 className="text-sm font-semibold">Subscribe to Release Notes ({variant})</h3>
          <p className="text-zinc-500 dark:text-zinc-400">Get notified on every component & MCP release.</p>
        </div>
        <button
          type="button"
          onClick={copyRss}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
        >
          {copiedRss ? <Check className="h-3 w-3 text-emerald-500" /> : <Rss className="h-3 w-3 text-amber-500" />}
          {copiedRss ? "Copied RSS" : "Copy RSS Feed"}
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (email.includes("@")) setSubscribed(true);
        }}
        className="flex gap-2"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="dev@company.com"
          className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 outline-none dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button
          type="submit"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
        >
          <Send className="h-3.5 w-3.5" />
          {subscribed ? "Subscribed" : "Subscribe"}
        </button>
      </form>
    </div>
  );
}
