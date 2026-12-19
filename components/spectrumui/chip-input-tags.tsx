"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export interface ChipInputTagsProps {
  className?: string;
}

export function ChipInputTags({ className = "" }: ChipInputTagsProps) {
  const [tags, setTags] = useState(["react", "typescript", "tailwind"]);
  const [draft, setDraft] = useState("");

  const addTag = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = draft.trim().toLowerCase();
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setDraft("");
  };

  return (
    <form
      onSubmit={addTag}
      className={`flex w-full max-w-md flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white p-2.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:text-indigo-300"
        >
          {tag}
          <button
            type="button"
            onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
            aria-label={`Remove ${tag}`}
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Add tag + Enter..."
        className="min-w-[110px] flex-1 bg-transparent px-1.5 py-1 outline-none"
      />
    </form>
  );
}
