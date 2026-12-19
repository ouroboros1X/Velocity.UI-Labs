"use client";

import React, { useMemo, useState } from "react";
import { Link2 } from "lucide-react";

export interface SlugSanitizerInputProps {
  className?: string;
}

export function SlugSanitizerInput({ className = "" }: SlugSanitizerInputProps) {
  const [title, setTitle] = useState("Velocity UI — Batch 20 Release!");

  const slug = useMemo(
    () =>
      title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, ""),
    [title]
  );

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-2.5 font-semibold">
        <Link2 className="h-4 w-4 text-indigo-500" />
        <span>URL Slug Sanitizer</span>
      </div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
      />
      <div className="mt-2.5 rounded-lg bg-zinc-50 px-3 py-2 font-mono text-[11px] text-indigo-600 dark:bg-zinc-900 dark:text-indigo-400">
        /docs/{slug || "untitled"}
      </div>
    </div>
  );
}
