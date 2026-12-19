"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";

export type FooterSocialNewsletterBlockVariant = "Modern" | "Compact";

export interface FooterSocialNewsletterBlockProps {
  variant?: FooterSocialNewsletterBlockVariant;
  className?: string;
}

export function FooterSocialNewsletterBlock({
  variant = "Modern",
  className = "",
}: FooterSocialNewsletterBlockProps) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <footer
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold">Velocity UI ({variant})</div>
          <div className="mt-1 flex gap-2 text-[11px] text-zinc-500">
            <span>GitHub</span>
            <span>·</span>
            <span>Discord</span>
            <span>·</span>
            <span>X</span>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes("@")) setJoined(true);
          }}
          className="flex gap-2"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Subscribe for releases..."
            className="h-8 rounded-lg border border-zinc-200 bg-zinc-50 px-3 outline-none dark:border-zinc-800 dark:bg-zinc-900"
          />
          <button
            type="submit"
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-900 px-3 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
          >
            <Send className="h-3 w-3" />
            {joined ? "Joined" : "Join"}
          </button>
        </form>
      </div>
    </footer>
  );
}
