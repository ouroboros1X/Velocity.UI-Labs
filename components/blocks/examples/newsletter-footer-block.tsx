"use client";

import React, { useState } from "react";

export function NewsletterFooterBlock({ variant = "Columns" }: { variant?: string }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="w-full rounded-2xl border border-zinc-200 bg-white p-6 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="grid gap-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-sm font-bold text-zinc-950 dark:text-zinc-50">Velocity UI ({variant})</div>
          <p className="mt-1 max-w-xs text-zinc-500">Get release notes whenever new components and blocks ship.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSubscribed(true);
            }}
            className="mt-3 flex max-w-xs gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="you@domain.com"
              className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
            />
            <button type="submit" className="rounded-xl bg-zinc-950 px-3.5 py-1.5 font-semibold text-white dark:bg-indigo-500">
              {subscribed ? "Joined" : "Subscribe"}
            </button>
          </form>
        </div>

        <div>
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">Library</div>
          <ul className="mt-2 space-y-1.5 text-zinc-500">
            <li>Components</li>
            <li>Blocks</li>
            <li>Velocity MCP</li>
          </ul>
        </div>

        <div>
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">Resources</div>
          <ul className="mt-2 space-y-1.5 text-zinc-500">
            <li>Documentation</li>
            <li>Changelog</li>
            <li>Apache-2.0 License</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function Demo({ variant = "Columns" }: { variant?: string }) {
  return <NewsletterFooterBlock variant={variant} />;
}

export default Demo;
