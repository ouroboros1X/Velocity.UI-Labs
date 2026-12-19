"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";

export type EmailTemplatePreviewBlockVariant = "Desktop" | "Mobile";

export interface EmailTemplatePreviewBlockProps {
  variant?: EmailTemplatePreviewBlockVariant;
  className?: string;
}

const TEMPLATES = {
  Welcome: { subject: "Welcome to Velocity UI!", body: "Your workspace is ready. Run npx velocity-ui init to install your first component." },
  Reset: { subject: "Reset your password", body: "Click below to set a new password. This link expires in 15 minutes." },
  Invoice: { subject: "Receipt for December 2026", body: "Thank you for your payment of $290.00 for Velocity Pro." },
} as const;

type TemplateKey = keyof typeof TEMPLATES;

export function EmailTemplatePreviewBlock({
  variant = "Desktop",
  className = "",
}: EmailTemplatePreviewBlockProps) {
  const [key, setKey] = useState<TemplateKey>("Welcome");
  const active = TEMPLATES[key];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Mail className="h-4 w-4 text-sky-500" />
          Email Template ({variant})
        </span>
        <div className="flex gap-1">
          {(Object.keys(TEMPLATES) as TemplateKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKey(k)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                key === k
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`mx-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900 ${
          variant === "Mobile" ? "max-w-xs" : "w-full"
        }`}
      >
        <div className="text-sm font-semibold">{active.subject}</div>
        <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">{active.body}</p>
      </div>
    </div>
  );
}
