"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export interface TagsInputFieldProps {
  defaultTags?: string[];
  placeholder?: string;
  className?: string;
}

export function TagsInputField({
  defaultTags = ["react", "typescript", "tailwind"],
  placeholder = "Add tag & press Enter...",
  className = "",
}: TagsInputFieldProps) {
  const [tags, setTags] = useState<string[]>(defaultTags);
  const [draft, setDraft] = useState("");

  const addTag = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setDraft("");
  };

  const removeTag = (tag: string) => setTags((prev) => prev.filter((t) => t !== tag));

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === "Backspace" && !draft && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  return (
    <div className={`w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="font-medium text-zinc-700 dark:text-zinc-300">Package Keywords</span>
        <span className="font-mono text-[10px] text-zinc-400">{tags.length} tags</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 p-2 focus-within:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => removeTag(tag)}
              className="hover:text-indigo-950 dark:hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          className="min-w-[110px] flex-1 bg-transparent text-xs text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
        />
      </div>
    </div>
  );
}
