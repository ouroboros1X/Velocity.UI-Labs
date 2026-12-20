"use client";

import React, { useState } from "react";
import { Code2, Layers, Palette, Sparkles } from "lucide-react";

export type OnboardingRolePickerBlockVariant = "Cards" | "Compact";

export interface OnboardingRolePickerBlockProps {
  variant?: OnboardingRolePickerBlockVariant;
  className?: string;
}

const ROLES = [
  { id: "frontend", title: "Frontend Engineer", starter: "Next.js + Tailwind Starter", icon: Code2 },
  { id: "design", title: "Design Systems Lead", starter: "Tokens + Storybook Kit", icon: Palette },
  { id: "fullstack", title: "Product Founder", starter: "SaaS Billing + Auth Pack", icon: Layers },
] as const;

export function OnboardingRolePickerBlock({
  variant = "Cards",
  className = "",
}: OnboardingRolePickerBlockProps) {
  const [selectedId, setSelectedId] = useState<string>("frontend");
  const active = ROLES.find((r) => r.id === selectedId) ?? ROLES[0];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-4 text-xs font-semibold">
        <Sparkles className="h-4 w-4 text-violet-500" />
        <span>Personalize Your Workspace ({variant})</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {ROLES.map((r) => {
          const Icon = r.icon;
          const activeCard = r.id === selectedId;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedId(r.id)}
              className={`rounded-xl border p-3.5 text-left transition ${
                activeCard
                  ? "border-violet-500 bg-violet-500/10"
                  : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
              }`}
            >
              <Icon className="h-4 w-4 text-violet-500" />
              <div className="mt-2 text-xs font-semibold">{r.title}</div>
              <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{r.starter}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
        Selected starter kit: <span className="font-semibold text-zinc-900 dark:text-zinc-100">{active.starter}</span>
      </div>
    </div>
  );
}
