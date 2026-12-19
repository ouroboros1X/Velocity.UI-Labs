"use client";

import React from "react";
import { ArrowUpRight, Layers } from "lucide-react";

export interface BentoFeatureTileProps {
  title?: string;
  description?: string;
  cta?: string;
  className?: string;
}

export function BentoFeatureTile({
  title = "Zero-Config Registry",
  description = "Copy standalone React + TypeScript modules or install directly via npm and Velocity MCP.",
  cta = "Explore registry",
  className = "",
}: BentoFeatureTileProps) {
  return (
    <div
      className={`group relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.08) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
        <Layers className="h-4 w-4" />
      </div>
      <h3 className="relative z-10 mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
      <p className="relative z-10 mt-1.5 leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
      <div className="relative z-10 mt-4 inline-flex items-center gap-1 font-semibold text-indigo-600 transition-transform duration-200 group-hover:translate-x-0.5 dark:text-indigo-400">
        <span>{cta}</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}
