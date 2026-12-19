"use client";

import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";

export type FooterTrustBadgesBlockVariant = "Badges" | "Compact";

export interface FooterTrustBadgesBlockProps {
  variant?: FooterTrustBadgesBlockVariant;
  className?: string;
}

const CERTS = [
  { name: "SOC2 Type II", detail: "Audited annually by independent third-party assessors" },
  { name: "GDPR Ready", detail: "EU data residency and DPA included on all plans" },
  { name: "ISO 27001", detail: "Certified information security management controls" },
  { name: "HIPAA BAA", detail: "Available on Enterprise workspaces" },
] as const;

export function FooterTrustBadgesBlock({
  variant = "Badges",
  className = "",
}: FooterTrustBadgesBlockProps) {
  const [active, setActive] = useState<(typeof CERTS)[number]>(CERTS[0]);

  return (
    <footer
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CERTS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setActive(c)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold transition ${
                active.name === c.name
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {c.name}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-zinc-400">{variant} compliance bar</span>
      </div>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">{active.detail}</p>
    </footer>
  );
}
